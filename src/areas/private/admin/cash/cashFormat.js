/**
 * Funções pequenas de formatação do caixa (dinheiro, datas e nomes dos tipos).
 * Ficam num arquivo próprio para a tela ficar só com a parte visual.
 */

/** Nome de cada tipo de lançamento, igual ao da API (app/core/caixa.py → ROTULOS). */
export const TYPE_LABELS = {
  abertura: 'Abertura de caixa',
  entrada: 'Entrada de dinheiro',
  saida: 'Saída de dinheiro',
  fechamento: 'Fechamento de caixa',
};

const money = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

/** 1234.5 -> "R$ 1.234,50". Valor vazio vira traço. */
export function formatMoney(value) {
  return value === null || value === undefined ? '—' : money.format(value);
}

/**
 * Lê o que a pessoa digitou no campo de valor e devolve um NÚMERO (ou null se não der).
 * Aceita "100", "100,50", "100.50", "1.234,56" e "R$ 10".
 * A API confere de novo (no máximo 2 casas decimais), mas aqui já avisamos antes de enviar.
 */
export function parseMoney(text) {
  let clean = String(text ?? '').replace(/R\$/gi, '').replace(/\s/g, '');
  if (!clean) return null;
  // Com vírgula: o ponto é separador de milhar ("1.234,56"). Sem vírgula: o ponto é decimal ("100.50").
  clean = clean.includes(',') ? clean.replace(/\./g, '').replace(',', '.') : clean;
  return /^\d+(\.\d{1,2})?$/.test(clean) ? Number(clean) : null;
}

/** "2026-12-01" -> "01/12" (a data vem da API como texto; não passa por Date para não mudar de dia por fuso). */
export function formatDay(isoDate) {
  const [, month, day] = isoDate.split('-');
  return `${day}/${month}`;
}

/** Hora de Brasília ("14:35") a partir do instante UTC que a API envia. */
export function formatTime(isoDateTime) {
  return new Date(isoDateTime).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', timeZone: 'America/Sao_Paulo' });
}

/** Data de hoje no Brasil, no formato da API ("2026-12-08"). 'en-CA' escreve AAAA-MM-DD. */
export function todayInBrazil() {
  return new Date().toLocaleDateString('en-CA', { timeZone: 'America/Sao_Paulo' });
}

/** "2026-12" + (-1) -> "2026-11". Usado pelas setas de mês. */
export function shiftMonth(month, delta) {
  const [year, number] = month.split('-').map(Number);
  const date = new Date(year, number - 1 + delta, 1);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
}

/** Texto da diferença do fechamento: "Confere", "Sobra de R$ 20,00" ou "Falta de R$ 5,00". */
export function describeDifference(difference) {
  if (difference === null || difference === undefined) return '';
  if (difference === 0) return 'Confere';
  return difference > 0 ? `Sobra de ${formatMoney(difference)}` : `Falta de ${formatMoney(Math.abs(difference))}`;
}
