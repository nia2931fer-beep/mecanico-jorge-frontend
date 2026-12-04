/**
 * Catálogo central de erros HTTP usados no site.
 * Cada código tem título e mensagem em português. Use sempre o código que
 * descreve a situação real:
 *
 *  400 Bad Request ........ dados enviados inválidos
 *  401 Unauthorized ....... precisa estar logado (não autenticado)
 *  403 Forbidden .......... está logado, mas não tem permissão
 *  404 Not Found .......... rota/recurso que não existe
 *  429 Too Many Requests .. muitas tentativas seguidas
 *  500 Internal Error ..... falha inesperada no próprio app (ErrorBoundary)
 *  501 Not Implemented .... link/botão de recurso que ainda não foi construído
 *  502 Bad Gateway ........ servidor respondeu algo que o app não entende
 *  503 Service Unavailable  servidor fora do ar / sem conexão com a API
 *  504 Gateway Timeout .... servidor não respondeu a tempo
 */
export const ERROR_CATALOG = {
  400: { title: 'Dados inválidos', message: 'Não foi possível processar as informações enviadas. Confira os campos e tente novamente.' },
  401: { title: 'Acesso não autorizado', message: 'Você precisa entrar na sua conta para acessar esta página.' },
  403: { title: 'Acesso negado', message: 'Sua conta não tem permissão para acessar esta página.' },
  404: { title: 'Página não encontrada', message: 'O endereço que você acessou não existe ou foi movido.' },
  429: { title: 'Muitas tentativas', message: 'Você fez muitas tentativas seguidas. Aguarde alguns instantes e tente de novo.' },
  500: { title: 'Algo deu errado', message: 'Ocorreu um erro inesperado. Tente recarregar a página; se continuar, fale com a gente.' },
  501: { title: 'Recurso ainda não disponível', message: 'Esta funcionalidade está em desenvolvimento e será liberada em breve.' },
  502: { title: 'Resposta inválida do servidor', message: 'O servidor enviou uma resposta que não conseguimos entender. Tente novamente em instantes.' },
  503: { title: 'Serviço indisponível', message: 'Não conseguimos nos conectar ao servidor agora. Verifique sua internet e tente novamente.' },
  504: { title: 'Tempo de resposta esgotado', message: 'O servidor demorou demais para responder. Tente novamente em instantes.' },
};

/**
 * Devolve título e mensagem de um código HTTP (cai em 500 se não existir).
 * @param {number} status
 * @returns {{title: string, message: string}}
 */
export function getErrorInfo(status) {
  return ERROR_CATALOG[status] ?? ERROR_CATALOG[500];
}
