/**
 * Regras da página Produtos por "prateleiras" (seções). Funções PURAS: sem React e sem API,
 * por isso é fácil conferir o que elas fazem.
 *
 * SEÇÃO x CATEGORIA:
 *  - seção     = a prateleira onde o produto aparece (ex.: "Óleos de motor");
 *  - categoria = o grupo grande, usado no filtro "Categoria" (ex.: "Óleos e Fluidos").
 */

/** Seção de quem ficou sem escolha. Sempre aparece por ÚLTIMO. */
export const OTHERS = 'Outros';

/**
 * Ordem das prateleiras na página. O que não estiver aqui (uma seção nova criada pelo admin)
 * vem depois, em ordem alfabética. Para mudar a ordem, é só mexer nesta lista.
 */
export const SECTION_ORDER = ['Óleos de motor', 'Fluidos', 'Filtros', 'Freios', 'Suspensão', 'Elétrica'];

/** Texto de apoio embaixo do título de cada prateleira (opcional: sem texto aqui, não aparece). */
export const SECTION_HINTS = {
  'Óleos de motor': 'Lubrificantes para todo tipo de motor',
  Fluidos: 'Freio, arrefecimento e limpeza',
  Filtros: 'Óleo, ar, combustível e cabine',
  Freios: 'Pastilhas, discos e lonas',
};

const collator = new Intl.Collator('pt-BR');

/** Posição de uma seção na página: as conhecidas na ordem da lista, "Outros" no fim. */
function rank(name) {
  if (name === OTHERS) return Number.MAX_SAFE_INTEGER;
  const index = SECTION_ORDER.indexOf(name);
  return index === -1 ? SECTION_ORDER.length : index;
}

/** Nome da seção de um produto (produto antigo, sem o campo, cai em "Outros"). */
export const sectionOf = (product) => (product.section || '').trim() || OTHERS;

/**
 * Filtra os produtos pelos campos da barra do topo. Campo vazio = não filtra.
 * A busca ignora maiúsculas e acentos ("oleo" encontra "Óleo").
 * @param {Array} products
 * @param {{search?: string, brand?: string, category?: string}} filters
 */
export function filterProducts(products, { search = '', brand = '', category = '' } = {}) {
  const normalize = (text) => text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const term = normalize(search.trim());
  return products.filter((p) => (
    (!brand || p.brand === brand)
    && (!category || p.category === category)
    && (!term || normalize(`${p.name} ${p.brand} ${p.description}`).includes(term))
  ));
}

/**
 * Agrupa os produtos em prateleiras: [{ name, products }], já na ordem da página.
 * Prateleira sem produto não existe (não aparece vazia).
 */
export function groupBySection(products) {
  const groups = new Map();
  for (const product of products) {
    const name = sectionOf(product);
    if (!groups.has(name)) groups.set(name, []);
    groups.get(name).push(product);
  }
  return [...groups.entries()]
    .map(([name, items]) => ({ name, products: items }))
    .sort((a, b) => rank(a.name) - rank(b.name) || collator.compare(a.name, b.name));
}

/** Valores únicos (e em ordem alfabética) de um campo, para montar as listas de Marca e Categoria. */
export const uniqueValues = (products, field) => (
  [...new Set(products.map((p) => p[field]).filter(Boolean))].sort(collator.compare)
);
