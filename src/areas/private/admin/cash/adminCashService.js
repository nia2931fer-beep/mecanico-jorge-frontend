import { getBlob, getJson, postJson } from '@/shared/services/api';

/**
 * Chamadas da API usadas só pelo painel do caixa (todas exigem login de administrador).
 * A tela não monta URL: pede aqui, e se a API mudar, só este arquivo muda.
 * Os nomes dos campos que VOLTAM da API são camelCase (tipoRotulo, saldoApos, qtdFechamentos...).
 */

/** Situação agora: { aberto, saldo, abertoDesde, tiposPermitidos }. */
export const getCashStatus = () => getJson('/caixa/situacao');

/**
 * Faz um lançamento. Tipos: 'abertura' | 'entrada' | 'saida' | 'fechamento'.
 * @param {{type: string, amount: number, description?: string}} entry
 * @returns {Promise<object>} o lançamento criado (no fechamento traz esperado e diferenca).
 */
export const addCashEntry = ({ type, amount, description }) =>
  postJson('/caixa/movimentos', { tipo: type, valor: amount, descricao: description ?? '' });

/** Cancela um lançamento (ele continua registrado, marcado como cancelado). O motivo é obrigatório. */
export const cancelCashEntry = (id, reason) => postJson(`/caixa/movimentos/${id}/cancelar`, { motivo: reason });

/** O mês dividido em semanas, com totais. `month` = "2026-12"; sem ele a API usa o mês atual. */
export const getCashMonth = (month) => getJson(month ? `/caixa/mes?mes=${encodeURIComponent(month)}` : '/caixa/mes');

/** Baixa a planilha do mês. Devolve um Blob (a tela transforma em download). */
export const downloadCashExcel = (month) => getBlob(`/caixa/excel?mes=${encodeURIComponent(month)}`);
