import './ContactInfoItem.css';

/**
 * Linha de informação de contato: quadrado colorido com ícone + rótulo + valor.
 * @param {React.ComponentType} [icon] - Ícone do lucide-react (quadrado colorido atrás).
 * @param {string} [image] - Ou: imagem pronta (ex.: o ícone oficial do WhatsApp, que já é o próprio quadrado).
 * @param {string} label - Ex.: "E-mail".
 * @param {string} value - Ex.: o endereço de e-mail.
 * @param {string} [href] - Se informado, o valor vira link (mailto:, tel:, https:).
 * @param {React.ReactNode} [action] - Elemento extra à direita (ex.: botão do WhatsApp).
 */
export default function ContactInfoItem({ icon: Icon, image, label, value, href, action }) {
  const external = href?.startsWith('http');
  return (
    <li className="info-item">
      {image
        ? <img className="info-item__image" src={image} alt="" width="44" height="44" />
        : <span className="info-item__icon"><Icon size={24} aria-hidden="true" /></span>}
      <div className="info-item__text">
        <span className="info-item__label">{label}</span>
        {href
          ? <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{value}</a>
          : <span>{value}</span>}
      </div>
      {action}
    </li>
  );
}
