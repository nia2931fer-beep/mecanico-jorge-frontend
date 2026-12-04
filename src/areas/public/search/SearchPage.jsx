import { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '@/areas/public/products/ProductCard/ProductCard';
import ServiceCard from '@/areas/public/services/ServiceCard/ServiceCard';
import Button from '@/shared/components/Button/Button';
import ErrorState from '@/shared/errors/ErrorState/ErrorState';
import { HttpError, toUserError } from '@/shared/errors/HttpError';
import { getJson, isAbort } from '@/shared/services/api';
import { usePageTitle } from '@/shared/hooks/usePageTitle';
import './SearchPage.css';

function validResults(data) {
  if (!Array.isArray(data?.products) || !Array.isArray(data?.services)) {
    throw new HttpError(502);
  }
  return data;
}

export default function SearchPage() {
  usePageTitle('Pesquisar');
  const [params, setParams] = useSearchParams();
  const query = (params.get('q') ?? '').trim();
  const [input, setInput] = useState(query);
  const [attempt, setAttempt] = useState(0);
  const [state, setState] = useState({ status: 'idle', results: null, error: null });

  useEffect(() => setInput(query), [query]);

  useEffect(() => {
    if (query.length < 2) {
      setState({ status: 'idle', results: null, error: null });
      return undefined;
    }

    const controller = new AbortController();
    setState({ status: 'loading', results: null, error: null });
    getJson(`/search?q=${encodeURIComponent(query)}`, { signal: controller.signal })
      .then(validResults)
      .then((results) => setState({ status: 'success', results, error: null }))
      .catch((error) => {
        if (isAbort(error)) return;
        setState({ status: 'error', results: null, error: toUserError(error) });
      });

    return () => controller.abort('cancel');
  }, [query, attempt]);

  function submit(event) {
    event.preventDefault();
    const value = input.trim();
    if (value.length < 2) return;
    setParams({ q: value });
  }

  const total = state.results
    ? state.results.products.length + state.results.services.length
    : 0;

  return (
    <section className="search-page container fill">
      <h1>Pesquisar produtos e serviços</h1>
      <p>Encontre peças e serviços disponíveis na Mecânico Jorge.</p>

      <form className="search-page__form" role="search" onSubmit={submit}>
        <label className="sr-only" htmlFor="site-search">O que você procura?</label>
        <input
          id="site-search"
          type="search"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Ex.: filtro de óleo, freios..."
          minLength={2}
          maxLength={100}
          required
        />
        <Button type="submit"><Search size={18} aria-hidden="true" /> Pesquisar</Button>
      </form>

      {query.length === 1 && <p className="search-page__info">Digite pelo menos 2 caracteres para pesquisar.</p>}
      {state.status === 'loading' && <p className="search-page__info" aria-busy="true">Pesquisando…</p>}
      {state.status === 'error' && (
        <ErrorState
          status={state.error.status}
          message={state.error.message}
          onRetry={() => setAttempt((current) => current + 1)}
        />
      )}
      {state.status === 'success' && total === 0 && (
        <p className="search-page__info">Nenhum produto ou serviço encontrado para “{query}”.</p>
      )}
      {state.status === 'success' && total > 0 && (
        <div className="search-page__results">
          <p className="search-page__count">{total} resultado(s) para “{query}”</p>
          {state.results.products.length > 0 && (
            <section aria-labelledby="search-products-title">
              <h2 id="search-products-title">Produtos ({state.results.products.length})</h2>
              <div className="card-grid search-page__grid">
                {state.results.products.map((product) => <ProductCard key={product.id} product={product} />)}
              </div>
            </section>
          )}
          {state.results.services.length > 0 && (
            <section aria-labelledby="search-services-title">
              <h2 id="search-services-title">Serviços ({state.results.services.length})</h2>
              <div className="card-grid search-page__grid">
                {state.results.services.map((service) => <ServiceCard key={service.id} service={service} />)}
              </div>
            </section>
          )}
        </div>
      )}
    </section>
  );
}
