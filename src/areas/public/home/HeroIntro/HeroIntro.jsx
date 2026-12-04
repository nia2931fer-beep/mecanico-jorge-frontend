import Button from '@/shared/components/Button/Button';
import './HeroIntro.css';

/**
 * Apresentação da home: nome da oficina, slogan, descrição e os dois botões
 * (ver serviços / login).
 */
export default function HeroIntro() {
  return (
    <div className="hero-intro">
      <h1>
        <span className="hero-intro__name">Mecânico Jorge</span>
        <span className="hero-intro__sub">Auto Peças</span>
      </h1>
      <p className="hero-intro__tagline">Manutenção automotiva<br />com confiança e qualidade.</p>
      <p className="hero-intro__desc">Serviços mecânicos e produtos para cuidar do seu veículo.</p>

      <div className="hero-intro__actions">
        <Button to="/servicos" className="hero-intro__primary">Conheça nossos serviços</Button>
        <Button to="/login" variant="outline" className="hero-intro__login">Login</Button>
      </div>
    </div>
  );
}
