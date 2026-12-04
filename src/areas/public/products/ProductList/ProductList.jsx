import Button from '@/shared/components/Button/Button';
import ErrorState from '@/shared/errors/ErrorState/ErrorState';
import ProductCard from '../ProductCard/ProductCard';
import './ProductList.css';

/**
 * Resultado da página de produtos. Cobre TODOS os estados, para nunca ficar em branco:
 *  - loading ... 6 "esqueletos" animados
 *  - error ..... erro com o código HTTP (503, 504, 502...) e botão "Tentar novamente"
 *  - vazio ..... mensagem + "Limpar filtros" (ou aviso de catálogo vazio)
 *  - sucesso ... grade de ProductCard
 */
export default function ProductList({ status, products, error, onRetry, hasFilters, onClear }) {
  if (status === 'loading') {
    return (
      <div className="card-grid" aria-busy="true" aria-label="Carregando produtos">
        {Array.from({ length: 6 }, (_, i) => <div key={i} className="product-skeleton" />)}
      </div>
    );
  }

  if (status === 'error') return <ErrorState tone="light" status={error?.status} message={error?.message} onRetry={onRetry} />;

  if (products.length === 0) {
    return (
      <div className="product-list__empty" role="status">
        <p>{hasFilters ? 'Nenhum produto encontrado com esses filtros.' : 'Nenhum produto cadastrado no momento.'}</p>
        {hasFilters && <Button variant="outline" onClick={onClear} className="product-list__clear">Limpar filtros</Button>}
      </div>
    );
  }

  return (
    <div className="card-grid">
      {products.map((product) => <ProductCard key={product.id} product={product} />)}
    </div>
  );
}
