import { getErrorInfo } from './errorCatalog';

/**
 * Erro com código HTTP. Toda falha de rede/API vira um HttpError, assim a
 * interface sempre sabe qual código mostrar e qual mensagem exibir.
 */
export class HttpError extends Error {
  /**
   * @param {number} status - Código HTTP (ex.: 401, 503).
   * @param {string} [message] - Mensagem para o usuário (padrão: a do catálogo).
   * @param {{code?: string, cause?: unknown}} [extra] - Detalhes técnicos opcionais.
   */
  constructor(status, message, extra = {}) {
    super(message ?? getErrorInfo(status).message);
    this.name = 'HttpError';
    this.status = status;
    this.code = extra.code;
    this.cause = extra.cause;
  }
}

/**
 * Converte QUALQUER erro em { status, message } pronto para a tela.
 * Erros que não são HttpError viram 500.
 * @param {unknown} error
 * @returns {{status: number, message: string}}
 */
export function toUserError(error) {
  if (error instanceof HttpError) return { status: error.status, message: error.message };
  return { status: 500, message: getErrorInfo(500).message };
}
