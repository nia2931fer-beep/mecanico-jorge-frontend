import workshop from '../images/fachada.jpg';
import './AboutPhoto.css';

/**
 * Foto da oficina com a barra vermelha na lateral direita.
 * A foto original é vertical; o recorte horizontal mostra o interior e a calçada.
 */
export default function AboutPhoto() {
  return (
    <div className="about-photo">
      <img src={workshop} alt="Fachada e interior da oficina Mecânico Jorge" loading="lazy" />
    </div>
  );
}
