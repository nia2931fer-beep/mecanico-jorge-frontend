import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ShelfCard from './ShelfCard';
import { SECTION_HINTS } from '../sections';
import './ProductShelf.css';

/**
 * Uma prateleira: título da seção, linha vermelha e os produtos lado a lado numa linha só.
 *
 * - Modo normal: UMA linha que rola para o lado (dedo no celular, setas no computador).
 * - Modo `expanded` (depois de "Ver todos"): os produtos quebram em várias linhas, todos à mostra.
 *
 * @param {{name: string, products: Array, expanded: boolean, onToggle: () => void}} props
 */
export default function ProductShelf({ name, products, expanded, onToggle }) {
  const trackRef = useRef(null);
  const [canGoBack, setCanGoBack] = useState(false);
  const [canGoForward, setCanGoForward] = useState(false);
  const hint = SECTION_HINTS[name];
  const titleId = `shelf-${name.replace(/\s+/g, '-').toLowerCase()}`;

  // Liga/desliga as setas conforme a posição da rolagem (a seta só aparece se houver para onde ir).
  const updateArrows = useCallback(() => {
    const track = trackRef.current;
    if (!track || expanded) { setCanGoBack(false); setCanGoForward(false); return; }
    setCanGoBack(track.scrollLeft > 4);
    setCanGoForward(track.scrollLeft + track.clientWidth < track.scrollWidth - 4);
  }, [expanded]);

  useEffect(() => {
    updateArrows();
    window.addEventListener('resize', updateArrows);
    return () => window.removeEventListener('resize', updateArrows);
  }, [updateArrows, products.length]);

  const scrollByPage = (direction) => {
    const track = trackRef.current;
    if (track) track.scrollBy({ left: direction * track.clientWidth * 0.85, behavior: 'smooth' });
  };

  return (
    <section className="shelf" aria-labelledby={titleId}>
      <header className="shelf__header">
        <div>
          <h2 id={titleId}>{name}</h2>
          {hint && <p>{hint}</p>}
        </div>
        {/* Só vale a pena "Ver todos" se a linha não mostra tudo. Com poucos produtos o botão não aparece. */}
        {(expanded || canGoForward || canGoBack) && (
          <button type="button" className="shelf__all" onClick={onToggle}>
            {expanded ? '‹ Voltar' : 'Ver todos ›'}
          </button>
        )}
      </header>

      <div className="shelf__row">
        {!expanded && (
          <button type="button" className="shelf__arrow shelf__arrow--prev" onClick={() => scrollByPage(-1)} disabled={!canGoBack} aria-label={`${name}: produtos anteriores`}>
            <ChevronLeft size={22} aria-hidden="true" />
          </button>
        )}

        <div ref={trackRef} onScroll={updateArrows} className={`shelf__track${expanded ? ' shelf__track--expanded' : ''}`}>
          {products.map((product) => <ShelfCard key={product.id} product={product} />)}
        </div>

        {!expanded && (
          <button type="button" className="shelf__arrow shelf__arrow--next" onClick={() => scrollByPage(1)} disabled={!canGoForward} aria-label={`${name}: próximos produtos`}>
            <ChevronRight size={22} aria-hidden="true" />
          </button>
        )}
      </div>
    </section>
  );
}
