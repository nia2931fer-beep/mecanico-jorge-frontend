import Button from '@/shared/components/Button/Button';
import { getErrorInfo } from '../errorCatalog';
import './ErrorState.css';

/**
 * Erro "dentro da página" (não ocupa a tela toda): usado quando só uma parte
 * falha, como a lista de produtos sem conexão com a API.
 * @param {number} status - Código HTTP.
 * @param {string} [message] - Mensagem específica.
 * @param {Function} [onRetry] - Se informado, mostra o botão "Tentar novamente".
 * @param {'dark'|'light'} [tone] - Fundo onde aparece (para o contraste do texto).
 */
export default function ErrorState({ status = 500, message, onRetry, tone = 'dark' }) {
  const info = getErrorInfo(status);
  return (
    <div className={`error-state error-state--${tone}`} role="alert">
      <span className="error-state__code">{status}</span>
      <div>
        <strong>{info.title}</strong>
        <p>{message ?? info.message}</p>
      </div>
      {onRetry && <Button variant="outline" onClick={onRetry} className="error-state__retry">Tentar novamente</Button>}
    </div>
  );
}
