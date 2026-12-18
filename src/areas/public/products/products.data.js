/**
 * Catálogo LOCAL de produtos (usado quando não há API configurada e como
 * referência do formato). As imagens ficam em /public/products e são
 * referenciadas por URL — o mesmo formato do db.json do json-server.
 * TODO: marcas "A definir" e descrições são provisórias.
 */
export const PRODUCTS = [
  { id: 1, name: 'Filtro de óleo', brand: 'Wega', category: 'Filtros', section: 'Filtros', description: 'Filtro de óleo para motores.', image: '/products/filtro-oleo.jpg' },
  { id: 2, name: 'Filtro de ar', brand: 'Tecfil', category: 'Filtros', section: 'Filtros', description: 'Filtro de ar do motor.', image: '/products/filtro-ar.jpg' },
  { id: 3, name: 'Pastilha de freio', brand: 'A definir', category: 'Freios', section: 'Freios', description: 'Jogo de pastilhas de freio.', image: '/products/pastilha-freio.jpg' },
  { id: 4, name: 'Óleo', brand: 'Gulf', category: 'Lubrificantes', section: 'Óleos de motor', description: 'Óleo lubrificante sintético.', image: '/products/oleo.jpg' },
  { id: 5, name: 'Amortecedor', brand: 'A definir', category: 'Suspensão', section: 'Suspensão', description: 'Amortecedor para suspensão.', image: '/products/amortecedor.jpg' },
  { id: 6, name: 'Bateria', brand: 'Moura', category: 'Elétrica', section: 'Elétrica', description: 'Bateria automotiva.', image: '/products/bateria.jpg' },
];
