import { ArrowRight } from 'lucide-react';
import InstagramCarousel from './InstagramCarousel';
import { useInstagram } from './useInstagram';
import './InstagramSection.css';

// Perfil usado quando a API ainda não respondeu (ou não tem token): o botão nunca fica sem destino.
const DEFAULT_PROFILE_URL = 'https://www.instagram.com/mecanico_jorge_pa/';

/** Logo do Instagram desenhada à mão (quadrado com degradê + câmera). Não depende de biblioteca. */
function InstagramLogo() {
  return (
    <span className="ig-section__logo" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="44" height="44" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round">
        <rect x="3" y="3" width="18" height="18" rx="5.5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.2" cy="6.8" r="0.6" fill="#fff" />
      </svg>
    </span>
  );
}

/**
 * Bloco "Nosso Instagram" da página Sobre. É AUTOSSUFICIENTE: traz a própria linha vermelha
 * no topo, o próprio estilo e busca os posts sozinho. Para usar, basta colocar
 * <InstagramSection /> na AboutPage, embaixo da seção da oficina.
 *
 * Layout: logo e texto na metade esquerda, carrossel na metade direita (no celular, um embaixo do outro).
 */
export default function InstagramSection() {
  const instagram = useInstagram();
  const profileUrl = instagram.profileUrl || DEFAULT_PROFILE_URL;
  // Só mostramos o carrossel quando existem posts. Enquanto carrega, um esqueleto ocupa o lugar.
  const showCarousel = instagram.status === 'ready';
  const showSkeleton = instagram.status === 'loading';

  return (
    <section className="ig-section" aria-labelledby="ig-section-title">
      <hr className="ig-section__line" /> {/* a linha vermelha */}
      <div className="ig-section__inner">
        <div className="ig-section__intro">
          <InstagramLogo />
          <div>
            <h2 id="ig-section-title">Nosso <span>Instagram</span></h2>
            <p>Acompanhe novidades, dicas, promoções e muito mais no nosso Instagram!</p>
            <a className="ig-section__btn" href={profileUrl} target="_blank" rel="noopener noreferrer">
              @mecanico_jorge_pa <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="ig-section__feed">
          {showCarousel && <InstagramCarousel posts={instagram.posts} />}
          {showSkeleton && <div className="ig-section__skeleton" aria-hidden="true" />}
        </div>
      </div>
    </section>
  );
}
