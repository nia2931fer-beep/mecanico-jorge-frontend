import { Link } from 'react-router-dom';
import logo from '@/shared/assets/logo.png';
import './Logo.css';

/**
 * Logotipo oficial (extraído do PDF), clicável, leva à página inicial.
 * width/height reservam o espaço antes da imagem carregar (evita "pulo" do layout).
 */
export default function Logo() {
  return (
    <Link to="/" className="logo" aria-label="Mecânico Jorge Auto Peças — ir para o início">
      <img src={logo} alt="Mecânico Jorge Auto Peças" width="218" height="132" />
    </Link>
  );
}
