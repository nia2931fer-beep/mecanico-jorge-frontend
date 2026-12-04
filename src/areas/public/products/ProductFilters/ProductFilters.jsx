import './ProductFilters.css';

/**
 * Barra de busca + selects de marca e categoria (componente "controlado":
 * o estado fica no hook useProductFilter, na página).
 * @param {string} search / onSearch - Texto de busca e seu setter.
 * @param {string} brand / onBrand - Marca selecionada e seu setter.
 * @param {string} category / onCategory - Categoria selecionada e seu setter.
 * @param {string[]} brands / categories - Opções dos selects.
 * @param {boolean} [disabled] - Desativa os controles (ex.: enquanto carrega ou se deu erro).
 */
export default function ProductFilters({ search, onSearch, brand, onBrand, category, onCategory, brands, categories, disabled = false }) {
  return (
    <form className="filters" role="search" onSubmit={(e) => e.preventDefault()}>
      <input
        type="search" className="filters__field filters__search" placeholder="Buscar produto..."
        value={search} onChange={(e) => onSearch(e.target.value)} aria-label="Buscar produto" disabled={disabled}
      />
      <select className="filters__field filters__select" value={brand} onChange={(e) => onBrand(e.target.value)} aria-label="Filtrar por marca" disabled={disabled}>
        <option value="">Marca</option>
        {brands.map((b) => <option key={b} value={b}>{b}</option>)}
      </select>
      <select className="filters__field filters__select" value={category} onChange={(e) => onCategory(e.target.value)} aria-label="Filtrar por categoria" disabled={disabled}>
        <option value="">Categoria</option>
        {categories.map((c) => <option key={c} value={c}>{c}</option>)}
      </select>
    </form>
  );
}
