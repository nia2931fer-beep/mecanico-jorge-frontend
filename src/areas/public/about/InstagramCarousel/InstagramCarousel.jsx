import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Images, Play } from 'lucide-react';
import './InstagramCarousel.css';

/** Um quadradinho do carrossel: a imagem do post, que abre o post no Instagram. */
function PostCard({ post }) {
  // Texto para leitores de tela: a legenda, ou uma frase genérica se o post não tiver legenda.
  const label = post.legenda ? `Abrir no Instagram: ${post.legenda}` : 'Abrir publicação no Instagram';
  return (
    <a
      className="ig-card"
      href={post.link}
      target="_blank"
      rel="noopener noreferrer" // segurança: a página aberta não controla a nossa
      aria-label={label}
    >
      <img src={post.imagem} alt="" loading="lazy" referrerPolicy="no-referrer" />
      {/* Selo no canto: vídeo ganha ▶, álbum ganha o ícone de várias fotos */}
      {post.tipo === 'video' && <Play className="ig-card__badge" size={18} aria-hidden="true" />}
      {post.tipo === 'album' && <Images className="ig-card__badge" size={18} aria-hidden="true" />}
      {post.legenda && <span className="ig-card__caption">{post.legenda}</span>}
    </a>
  );
}

/**
 * Carrossel horizontal. Usa a rolagem nativa do navegador (scroll-snap):
 * no celular o dedo arrasta; no computador as setas rolam uma "página".
 * Não precisa de biblioteca nenhuma.
 *
 * @param {{posts: Array}} props
 */
export default function InstagramCarousel({ posts }) {
  const trackRef = useRef(null);
  const [canGoBack, setCanGoBack] = useState(false);
  const [canGoForward, setCanGoForward] = useState(posts.length > 1);

  // Liga/desliga as setas conforme a posição da rolagem.
  const updateArrows = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    setCanGoBack(track.scrollLeft > 4);
    // 4px de folga: navegadores arredondam a rolagem de formas diferentes
    setCanGoForward(track.scrollLeft + track.clientWidth < track.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateArrows();
    window.addEventListener('resize', updateArrows);
    return () => window.removeEventListener('resize', updateArrows);
  }, [updateArrows, posts.length]);

  /** Rola quase uma tela inteira para o lado (direction: -1 volta, 1 avança). */
  const scrollByPage = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: direction * track.clientWidth * 0.9, behavior: 'smooth' });
  };

  return (
    <div className="ig-carousel">
      <button
        type="button"
        className="ig-carousel__arrow ig-carousel__arrow--prev"
        onClick={() => scrollByPage(-1)}
        disabled={!canGoBack}
        aria-label="Posts anteriores"
      >
        <ChevronLeft size={22} aria-hidden="true" />
      </button>

      {/* tabIndex 0: quem usa teclado consegue focar e rolar com as setas do teclado */}
      <div className="ig-carousel__track" ref={trackRef} onScroll={updateArrows} tabIndex={0} role="region" aria-label="Últimas publicações do Instagram">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>

      <button
        type="button"
        className="ig-carousel__arrow ig-carousel__arrow--next"
        onClick={() => scrollByPage(1)}
        disabled={!canGoForward}
        aria-label="Próximos posts"
      >
        <ChevronRight size={22} aria-hidden="true" />
      </button>
    </div>
  );
}
