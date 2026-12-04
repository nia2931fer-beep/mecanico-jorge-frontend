import './FeatureHighlight.css';

/**
 * Destaque curto: ícone vermelho + texto (faixa de diferenciais da home).
 * @param {string} icon - Caminho da imagem do ícone.
 * @param {string} label - Texto abaixo do ícone.
 */
export default function FeatureHighlight({ icon, label }) {
  return (
    <li className="feature">
      <img src={icon} alt="" width="36" height="36" />
      <span>{label}</span>
    </li>
  );
}
