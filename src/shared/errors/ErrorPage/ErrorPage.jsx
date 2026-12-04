import Button from '@/shared/components/Button/Button';
import { usePageTitle } from '@/shared/hooks/usePageTitle';
import { getErrorInfo } from '../errorCatalog';
import './ErrorPage.css';

// Ações padrão quando a página não define as próprias
const DEFAULT_ACTIONS = [{ label: 'Voltar ao início', to: '/' }, { label: 'Falar com a gente', to: '/contato', variant: 'outline' }];

/**
 * Página de erro de tela cheia, sempre com o código HTTP correto em destaque.
 * @param {number} code - 401, 403, 404, 500, 501, 503...
 * @param {string} [title] - Substitui o título do catálogo.
 * @param {string} [message] - Substitui a mensagem do catálogo.
 * @param {Array<{label: string, to?: string, href?: string, onClick?: Function, variant?: string, state?: object}>} [actions]
 *        Botões de saída (o primeiro é o principal).
 */
export default function ErrorPage({ code = 500, title, message, actions = DEFAULT_ACTIONS }) {
  const info = getErrorInfo(code);
  const finalTitle = title ?? info.title;
  usePageTitle(`${code} — ${finalTitle}`);

  return (
    <section className="error-page fill" aria-labelledby="error-title">
      <div className="error-page__box">
        <p className="error-page__code" aria-hidden="true">{code}</p>
        <h1 id="error-title"><span className="sr-only">Erro {code}: </span>{finalTitle}</h1>
        <p className="error-page__message">{message ?? info.message}</p>
        <div className="error-page__actions">
          {actions.map(({ label, variant, ...rest }, index) => (
            <Button key={label} variant={variant ?? (index === 0 ? 'primary' : 'outline')} {...rest}>{label}</Button>
          ))}
        </div>
      </div>
    </section>
  );
}
