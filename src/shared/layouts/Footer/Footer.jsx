import { Link } from 'react-router-dom';
import { CONTACT, WHATSAPP_DISPLAY } from '@/shared/data/site';
import { getWhatsAppLink } from '@/shared/utils/whatsapp';
import './Footer.css';

// Só trata como telefone se não tiver máscara (ex.: "35********" ainda é um dado pendente)
const phoneDigits = CONTACT.phone.replace(/\D/g, '');
const hasRealPhone = phoneDigits.length >= 10 && !CONTACT.phone.includes('*');

/**
 * Rodapé do site.
 * @param {'social'|'copyright'} variant
 *  - social: slogan + links de WhatsApp, Telefone e Instagram.
 *  - copyright: só "direitos reservados" (login/área privada).
 *
 * "Telefone" nunca leva a um link quebrado: sem número real, abre a página de contato.
 */
export default function Footer({ variant = 'social' }) {
  if (variant === 'copyright') {
    return (
      <footer className="footer footer--copyright">
        <p>{new Date().getFullYear()} Mecânico Jorge. Todos os direitos reservados.</p>
      </footer>
    );
  }

  return (
    <footer className="footer">
      <p>Mecânico Jorge • Manutenção automotiva e autopeças</p>
      <p className="footer__links">
        <a href={getWhatsAppLink('Olá! Vim pelo site.')} target="_blank" rel="noopener noreferrer" title={WHATSAPP_DISPLAY}>WhatsApp</a>
        <span aria-hidden="true">•</span>
        {hasRealPhone ? <a href={`tel:+55${phoneDigits}`}>Telefone</a> : <Link to="/contato">Telefone</Link>}
        <span aria-hidden="true">•</span>
        <a href={CONTACT.instagramUrl} target="_blank" rel="noopener noreferrer">Instagram</a>
      </p>
    </footer>
  );
}
