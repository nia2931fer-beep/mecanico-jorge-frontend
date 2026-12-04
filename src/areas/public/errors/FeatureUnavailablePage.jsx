import ErrorPage from '@/shared/errors/ErrorPage/ErrorPage';
import { getWhatsAppLink } from '@/shared/utils/whatsapp';

/**
 * 501 — Not Implemented. Usada por todo link/botão cuja função ainda não existe
 * (busca, carrinho, cadastro, recuperar senha, painel admin), em vez de deixar
 * a página em branco.
 * @param {string} feature - Nome do recurso, mostrado na mensagem.
 */
export default function FeatureUnavailablePage({ feature = 'Este recurso' }) {
  return (
    <ErrorPage
      code={501}
      title={`${feature} em breve`}
      message={`${feature} ainda não está disponível. Enquanto isso, fale com a gente pelo WhatsApp que atendemos você.`}
      actions={[
        { label: 'Voltar ao início', to: '/' },
        { label: 'Chamar no WhatsApp', href: getWhatsAppLink(`Olá! Tentei usar: ${feature}.`), variant: 'outline' },
      ]}
    />
  );
}
