import HeroIntro from './HeroIntro/HeroIntro';
import HeroPhoto from './HeroPhoto/HeroPhoto';
import Highlights from './Highlights/Highlights';
import { usePageTitle } from '@/shared/hooks/usePageTitle';
import './HomePage.css';

/**
 * Página inicial (pública). Apenas MONTA as seções:
 *  - coluna esquerda: HeroIntro (títulos e botões) + Highlights (diferenciais)
 *  - coluna direita: HeroPhoto (foto circular do Jorge)
 * O painel cinza e a barra vermelha do PDF são decoração desenhada pelo CSS (::before / ::after).
 */
export default function HomePage() {
  usePageTitle();
  return (
    <section className="home fill">
      <div className="home__text">
        <HeroIntro />
        <Highlights />
      </div>
      <HeroPhoto />
    </section>
  );
}
