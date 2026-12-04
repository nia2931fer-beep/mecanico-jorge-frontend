import { useRef, useState } from 'react';
import Button from '@/shared/components/Button/Button';
import { formatPhone } from '@/shared/utils/formatters';
import { getWhatsAppLink } from '@/shared/utils/whatsapp';
import { toUserError } from '@/shared/errors/HttpError';
import { sendContactMessage } from '../contactService';
import './ContactForm.css';

/**
 * Formulário "Envie uma mensagem".
 * Fluxo: digitar → validar (400 no cliente) → enviar (contactService) → sucesso OU erro com código
 * (503 sem conexão, 504 demorou, 5xx servidor...). Nunca falha em silêncio.
 * @param {string} [initialMessage] - Texto inicial (ex.: serviço escolhido em "Saiba mais").
 */
export default function ContactForm({ initialMessage = '' }) {
  const formRef = useRef(null);
  const [values, setValues] = useState({ name: '', phone: '', message: initialMessage });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [failure, setFailure] = useState(null);  // { status, message } quando status === 'error'
  const [whatsAppLink, setWhatsAppLink] = useState('');

  // Atualiza um campo (telefone passa pela máscara) e limpa o erro dele
  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: name === 'phone' ? formatPhone(value) : value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    if (status !== 'sending') setStatus('idle');
  };

  // Regras de validação → { campo: 'mensagem' }
  const validate = () => {
    const found = {};
    if (values.name.trim().length < 2) found.name = 'Informe seu nome.';
    if (values.phone.replace(/\D/g, '').length < 10) found.phone = 'Informe um telefone com DDD.';
    if (values.message.trim().length < 5) found.message = 'Escreva sua mensagem.';
    return found;
  };

  // Envia se válido; se não, foca no primeiro campo com problema
  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status === 'sending') return; // evita envio duplicado por duplo clique
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) {
      requestAnimationFrame(() => formRef.current?.querySelector('[aria-invalid="true"]')?.focus());
      return;
    }

    const name = values.name.trim();
    const phone = values.phone.trim();
    const message = values.message.trim();
    const whatsAppMessage = `Nova mensagem pelo formulário do site\n\nNome: ${name}\nTelefone: ${phone}\nMensagem:\n${message}`;
    // Abre a aba durante o clique para que o navegador não bloqueie o WhatsApp após o POST.
    const whatsAppWindow = window.open('about:blank', '_blank');

    setStatus('sending');
    try {
      await sendContactMessage({ name, phone, message });
    } catch (error) {
      whatsAppWindow?.close();
      setFailure(toUserError(error));
      setStatus('error');
      return;
    }

    const url = getWhatsAppLink(whatsAppMessage);
    setWhatsAppLink(url);
    setStatus('success');
    setValues({ name: '', phone: '', message: '' });
    if (whatsAppWindow && !whatsAppWindow.closed) {
      whatsAppWindow.opener = null;
      whatsAppWindow.location.href = url;
    }
  };

  return (
    <form ref={formRef} className="contact-form" onSubmit={handleSubmit} noValidate>
      <h2>Envie uma mensagem</h2>

      <label className="contact-form__field">
        <span className="sr-only">Nome</span>
        <input name="name" placeholder="Nome" value={values.name} onChange={handleChange} aria-invalid={!!errors.name} autoComplete="name" maxLength={80} />
        {errors.name && <small role="alert">{errors.name}</small>}
      </label>

      <label className="contact-form__field">
        <span className="sr-only">Telefone</span>
        <input name="phone" type="tel" inputMode="tel" placeholder="Telefone" value={values.phone} onChange={handleChange} aria-invalid={!!errors.phone} autoComplete="tel" />
        {errors.phone && <small role="alert">{errors.phone}</small>}
      </label>

      <label className="contact-form__field">
        <span className="sr-only">Mensagem</span>
        <textarea name="message" rows={3} placeholder="Mensagem" value={values.message} onChange={handleChange} aria-invalid={!!errors.message} maxLength={1000} />
        {errors.message && <small role="alert">{errors.message}</small>}
      </label>

      <Button type="submit" block disabled={status === 'sending'} className="contact-form__submit">
        {status === 'sending' ? 'Enviando...' : 'Enviar'}
      </Button>

      {status === 'success' && (
        <div className="contact-form__feedback" role="status">
          <p>Mensagem salva no site. O WhatsApp abriu com o texto preenchido; confirme o envio por lá.</p>
          <Button href={whatsAppLink} variant="whatsapp">Abrir WhatsApp</Button>
        </div>
      )}
      {status === 'error' && (
        <p className="contact-form__feedback contact-form__feedback--error" role="alert">
          <strong>Erro {failure?.status}:</strong> {failure?.message} Se preferir, fale pelo WhatsApp.
        </p>
      )}
    </form>
  );
}
