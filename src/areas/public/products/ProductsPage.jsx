import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import ErrorState from '@/shared/errors/ErrorState/ErrorState';
import { usePageTitle } from '@/shared/hooks/usePageTitle';
import ProductShelf from './ProductShelf/ProductShelf';
import { useProductList } from './useProductList';
import { filterProducts, groupBySection, uniqueValues } from './sections';
import './ProductsPage.css';

/**
 * Página "Produtos e Autopeças" (rota /produtos), organizada em PRATELEIRAS (seções):
 * cada seção tem um título e os produtos lado a lado, numa linha só.
 *
 * Fluxo dos dados:  API -> useProductList -> filterProducts (busca/marca/categoria)
 *                   -> groupBySection (prateleiras na ordem certa) -> uma <ProductShelf> por seção.
 */
export default function ProductsPage() {
  usePageTitle('Produtos e autopeças');
  const { status, products, error, retry } = useProductList();

  // Estado dos filtros da barra do topo
  const [search, setSearch] = useState('');
  const [brand, setBrand] = useState('');
  const [category, setCategory] = useState('');
  // Seção "aberta" (botão rápido ou "Ver todos"). Vazio = mostra todas as prateleiras.
  const [section, setSection] = useState('');

  // As listas de Marca e Categoria saem dos próprios produtos (criou um produto com marca nova, ela já aparece).
  const brands = useMemo(() => uniqueValues(products, 'brand'), [products]);
  const categories = useMemo(() => uniqueValues(products, 'category'), [products]);

  const shelves = useMemo(
    () => groupBySection(filterProducts(products, { search, brand, category })),
    [products, search, brand, category],
  );

  // Se os filtros fizeram a seção escolhida sumir, voltamos a mostrar tudo (em vez de uma tela vazia).
  const activeSection = shelves.some((s) => s.name === section) ? section : '';
  const visibleShelves = activeSection ? shelves.filter((s) => s.name === activeSection) : shelves;
  const toggleSection = (name) => setSection((current) => (current === name ? '' : name));

  return (
    <main className="products-page">
      <div className="products-page__inner">
        <h1>Produtos e autopeças</h1>
        <p className="products-page__subtitle">Encontre peças e produtos para o seu veículo</p>

        {status === 'loading' && <p className="products-page__info" role="status">Carregando produtos…</p>}
        {status === 'error' && <ErrorState status={error.status} message={error.message} onRetry={retry} />}

        {status === 'success' && (
          <>
            <form className="products-page__filters" role="search" onSubmit={(e) => e.preventDefault()}>
              <label className="products-page__search">
                <Search size={18} aria-hidden="true" />
                <input type="search" placeholder="Buscar produto" value={search} onChange={(e) => setSearch(e.target.value)} aria-label="Buscar produto" />
              </label>
              <select value={brand} onChange={(e) => setBrand(e.target.value)} aria-label="Marca">
                <option value="">Marca</option>
                {brands.map((b) => <option key={b} value={b}>{b}</option>)}
              </select>
              <select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Categoria">
                <option value="">Categoria</option>
                {categories.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </form>

            {/* Botões rápidos: "Tudo" + uma seção por botão. Só aparecem seções que têm produto. */}
            {shelves.length > 1 && (
              <nav className="products-page__chips" aria-label="Seções">
                <button type="button" className={activeSection === '' ? 'is-on' : ''} onClick={() => setSection('')}>Tudo</button>
                {shelves.map((s) => (
                  <button key={s.name} type="button" className={activeSection === s.name ? 'is-on' : ''} onClick={() => toggleSection(s.name)}>{s.name}</button>
                ))}
              </nav>
            )}

            {visibleShelves.length === 0 && (
              <p className="products-page__info">Nenhum produto encontrado. Tente outra busca ou limpe os filtros.</p>
            )}
            {visibleShelves.map((s) => (
              <ProductShelf key={s.name} name={s.name} products={s.products} expanded={activeSection === s.name} onToggle={() => toggleSection(s.name)} />
            ))}
          </>
        )}
      </div>
    </main>
  );
}
