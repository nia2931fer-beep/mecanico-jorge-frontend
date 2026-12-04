import { API_URL, postJson } from '@/shared/services/api';
import { HttpError } from '@/shared/errors/HttpError';

/**
 * Envia a mensagem do formulário de contato (POST /mensagens).
 *  - Com API: grava a mensagem (falhas viram HttpError 503/504/4xx/5xx).
 *  - Sem API em DESENVOLVIMENTO: simula o envio para você testar a tela.
 *  - Sem API em PRODUÇÃO: erro 503 (nunca finge que enviou).
 * @param {{name: string, phone: string, message: string}} payload
 * @returns {Promise<void>}
 */
export async function sendContactMessage(payload) {
  if (!API_URL) {
    if (!import.meta.env.DEV) throw new HttpError(503);
    await new Promise((resolve) => setTimeout(resolve, 800));
    console.info('[contato simulado]', payload);
    return;
  }
  await postJson('/mensagens', {
    nome: payload.name,
    telefone: payload.phone,
    texto: payload.message,
    website: '',
  });
}
