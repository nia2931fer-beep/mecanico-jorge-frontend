import heroPhoto from '../images/jorge-hero.webp';
import './HeroPhoto.css';

/**
 * Foto circular do Jorge. O anel vermelho já faz parte da imagem (recortada do PDF
 * com fundo transparente) — por isso NÃO há borda desenhada por CSS (antes ela
 * duplicava os anéis).
 */
export default function HeroPhoto() {
  return (
    <div className="hero-photo">
      <img src={heroPhoto} alt="Jorge, mecânico, em sua oficina" width="900" height="900" />
    </div>
  );
}
