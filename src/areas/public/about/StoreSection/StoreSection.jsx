import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Handshake, Package, ShoppingCart } from 'lucide-react';
import { STORE_PHOTO, STORE_PILLARS } from './store.data';
import './StoreSection.css';

// Nome do ícone (vem do store.data.js) -> desenho.
const PILLAR_ICONS = { award: Award, handshake: Handshake, package: Package };

/**
 * Bloco "Sobre a loja" da página Sobre. AUTOSSUFICIENTE como o InstagramSection:
 * traz a própria linha vermelha no topo e o próprio estilo.
 * Para usar, coloque <StoreSection /> na AboutPage, embaixo do <InstagramSection />.
 */
export default function StoreSection() {
  // Se a foto não existir (arquivo ainda não colocado), o bloco ocupa a largura toda em vez de deixar um buraco.
  const [photoFailed, setPhotoFailed] = useState(false);

  return (
    <section className={`store-section${photoFailed ? ' store-section--no-photo' : ''}`} aria-labelledby="store-section-title">
      <hr className="store-section__line" /> {/* a linha vermelha */}
      <div className="store-section__inner">
        {!photoFailed && (
          <img className="store-section__photo" src={STORE_PHOTO} alt="Prateleiras da loja Mecânico Jorge" loading="lazy" onError={() => setPhotoFailed(true)} />
        )}

        <div className="store-section__text">
          <p className="store-section__eyebrow"><ShoppingCart size={26} aria-hidden="true" /> Sobre a loja</p>
          <h2 id="store-section-title">Loja Mecânico <span>Jorge</span></h2>
          <p className="store-section__lead">
            Aqui você encontra uma grande variedade de autopeças, acessórios e produtos automotivos
            das melhores marcas, com o melhor preço da região. Qualidade, confiança e praticidade
            em um só lugar!
          </p>
        </div>

        <ul className="store-section__pillars">
          {STORE_PILLARS.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.icon];
            return (
              <li key={pillar.title}>
                <Icon size={36} aria-hidden="true" />
                <strong>{pillar.title}</strong>
                <span>{pillar.text}</span>
              </li>
            );
          })}
        </ul>

        <Link className="store-section__btn" to="/produtos">
          Confira nossos produtos <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
