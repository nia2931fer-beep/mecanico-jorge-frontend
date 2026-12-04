import PageTitle from '@/shared/components/PageTitle/PageTitle';
import { usePageTitle } from '@/shared/hooks/usePageTitle';
import ProductFilters from './ProductFilters/ProductFilters';
import ProductList from './ProductList/ProductList';
import { useProducts } from './useProducts';
import { useProductFilter } from './useProductFilter';
import './ProductsPage.css';

/**
 * Página "Produtos e autopeças" (pública).
 * Une: título + ProductFilters (controles) + ProductList (resultado).
 *  - useProducts ........ carrega o catálogo (com loading/erro)
 *  - useProductFilter ... aplica busca e filtros
 */
export default function ProductsPage() {
  usePageTitle('Produtos');
  const { status, products, error, retry } = useProducts();
  const { filtered, brands, categories, clear, hasFilters, ...filters } = useProductFilter(products);

  return (
    <div className="products fill">
      <section className="container products__inner">
        <PageTitle tone="light" title="Produtos e autopeças" subtitle="Encontre peças e produtos para o seu veículo." />

        <ProductFilters
          search={filters.search} onSearch={filters.setSearch}
          brand={filters.brand} onBrand={filters.setBrand}
          category={filters.category} onCategory={filters.setCategory}
          brands={brands} categories={categories} disabled={status !== 'success'}
        />

        <ProductList status={status} products={filtered} error={error} onRetry={retry} hasFilters={hasFilters} onClear={clear} />
      </section>
    </div>
  );
}
