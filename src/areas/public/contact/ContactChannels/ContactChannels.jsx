import { Phone, Mail, Instagram } from 'lucide-react';
import Button from '@/shared/components/Button/Button';
import ContactInfoItem from './ContactInfoItem';
import { CONTACT, WHATSAPP_DISPLAY } from '@/shared/data/site';
import { getWhatsAppLink } from '@/shared/utils/whatsapp';
import whatsappApp from '../images/whatsapp-app.png';
import './ContactChannels.css';

// Telefone com máscara ("35********") é dado pendente: aparece como texto, nunca como link quebrado
const phoneDigits = CONTACT.phone.replace(/\D/g, '');
const phoneHref = phoneDigits.length >= 10 && !CONTACT.phone.includes('*') ? `tel:+55${phoneDigits}` : undefined;

/**
 * Lista dos canais de atendimento: WhatsApp (com botão), telefone, e-mail e Instagram.
 * Cada linha é um ContactInfoItem (mesma pasta).
 */
export default function ContactChannels() {
  return (
    <ul className="contact-channels">
      <ContactInfoItem
        image={whatsappApp} label="WhatsApp" value={WHATSAPP_DISPLAY}
        action={<Button href={getWhatsAppLink('Olá! Vim pelo site.')} variant="whatsapp">Chamar no whatsapp</Button>}
      />
      <ContactInfoItem icon={Phone} label="Telefone" value={CONTACT.phone} href={phoneHref} />
      <ContactInfoItem icon={Mail} label="E-mail" value={CONTACT.email} href={`mailto:${CONTACT.email}`} />
      <ContactInfoItem icon={Instagram} label="Instagram" value={CONTACT.instagram} href={CONTACT.instagramUrl} />
    </ul>
  );
}
