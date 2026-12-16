import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Download } from 'lucide-react';
import Button from '@/shared/components/Button/Button';
import ErrorState from '@/shared/errors/ErrorState/ErrorState';
import { toUserError } from '@/shared/errors/HttpError';
import { isAbort } from '@/shared/services/api';
import { usePageTitle } from '@/shared/hooks/usePageTitle';
import CashForm from './CashForm/CashForm';
import CashWeek from './CashWeek/CashWeek';
import { cancelCashEntry, downloadCashExcel, getCashMonth, getCashStatus } from './adminCashService';
import { describeDifference, formatMoney, shiftMonth, todayInBrazil } from './cashFormat';
import './AdminCashPage.css';

/**
 * Painel do CAIXA (PRIVADO: só administrador; a proteção está em App.jsx).
 *
 * Reúne, de cima para baixo:
 *   1. a situação do caixa agora (aberto/fechado e saldo esperado);
 *   2. o formulário de novo lançamento;
 *   3. o mês dividido em semanas (com totais) e o botão "Baixar Excel".
 *
 * Duas chamadas à API alimentam a tela: /caixa/situacao e /caixa/mes.
 * Depois de qualquer lançamento ou cancelamento, as duas são recarregadas.
 */
export default function AdminCashPage() {
  usePageTitle('Painel · Caixa');
  const [state, setState] = useState({ status: 'loading', cash: null, month: null, error: null });
  // Mês mostrado ("2026-12"). Vazio = a API devolve o mês atual e passamos a guardar o que ela devolveu.
  const [monthKey, setMonthKey] = useState('');
  const [notice, setNotice] = useState('');        // mensagem de sucesso (ex.: resultado do fechamento)
  const [actionError, setActionError] = useState('');
  const [cancelling, setCancelling] = useState(null); // lançamento que está sendo cancelado (ou null)
  const [downloading, setDownloading] = useState(false);

  const load = useCallback(() => {
    setState((s) => ({ ...s, status: 'loading', error: null }));
    return Promise.all([getCashStatus(), getCashMonth(monthKey)])
      .then(([cash, month]) => setState({ status: 'success', cash, month, error: null }))
      .catch((error) => {
        if (isAbort(error)) return;
        setState({ status: 'error', cash: null, month: null, error: toUserError(error) });
      });
  }, [monthKey]);

  useEffect(() => { load(); }, [load]);

  // Lançamento gravado: avisa (no fechamento, mostra a conta) e recarrega as duas listas.
  function handleSaved(entry) {
    setActionError('');
    setNotice(
      entry.tipo === 'fechamento'
        ? `Caixa fechado. Esperado ${formatMoney(entry.esperado)}, contado ${formatMoney(entry.valor)}: ${describeDifference(entry.diferenca)}.`
        : `${entry.tipoRotulo} de ${formatMoney(entry.valor)} lançada.`,
    );
    load();
  }

  // Muda de mês (setas). Usa o mês que a API devolveu como ponto de partida.
  function goToMonth(delta) {
    setNotice('');
    setMonthKey(shiftMonth(state.month.mes, delta));
  }

  async function handleDownload() {
    setActionError('');
    setDownloading(true);
    try {
      const blob = await downloadCashExcel(state.month.mes);
      // Truque padrão para baixar um arquivo que veio da API: cria um link temporário e "clica" nele.
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `caixa-${state.month.mes}.xlsx`;
      link.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      setActionError(toUserError(error).message);
    } finally {
      setDownloading(false);
    }
  }

  const { status, cash, month, error } = state;
  const today = todayInBrazil();

  return (
    <div className="admin-cash">
      <header className="admin-cash__header">
        <h1>Caixa</h1>
        {status === 'success' && (
          <Button variant="outline" onClick={handleDownload} disabled={downloading}>
            <Download size={18} aria-hidden="true" /> {downloading ? 'Gerando…' : 'Baixar Excel'}
          </Button>
        )}
      </header>

      {status === 'loading' && !cash && <p className="admin-cash__info">Carregando…</p>}
      {status === 'error' && <ErrorState status={error.status} message={error.message} onRetry={load} />}

      {cash && month && (
        <>
          <section className={`admin-cash__status ${cash.aberto ? 'is-open' : 'is-closed'}`} aria-live="polite">
            <strong>{cash.aberto ? 'Caixa aberto' : 'Caixa fechado'}</strong>
            {cash.aberto && <span>Saldo esperado: <b>{formatMoney(cash.saldo)}</b></span>}
          </section>

          {notice && <p className="admin-cash__notice" role="status">{notice}</p>}
          {actionError && <p className="admin-cash__error" role="alert">{actionError}</p>}

          <CashForm status={cash} onSaved={handleSaved} />

          {cancelling && (
            <CancelBox
              entry={cancelling}
              onDone={() => { setCancelling(null); setNotice('Lançamento cancelado.'); load(); }}
              onBack={() => setCancelling(null)}
            />
          )}

          <nav className="admin-cash__month" aria-label="Mês mostrado">
            <Button variant="ghost" onClick={() => goToMonth(-1)} aria-label="Mês anterior"><ChevronLeft size={18} /></Button>
            <h2>{month.titulo}</h2>
            <Button variant="ghost" onClick={() => goToMonth(1)} aria-label="Próximo mês"><ChevronRight size={18} /></Button>
          </nav>

          <div className="admin-cash__weeks">
            {month.semanas.map((week) => (
              <CashWeek
                key={`${month.mes}-${week.numero}`}
                week={week}
                defaultOpen={week.inicio <= today && today <= week.fim}
                onCancel={setCancelling}
              />
            ))}
          </div>
          <p className="admin-cash__info">Semanas de segunda a domingo, cortadas no começo e no fim do mês. Lançamento cancelado fica registrado e não entra nas somas.</p>
        </>
      )}
    </div>
  );
}

/** Caixinha para CANCELAR um lançamento: pede o motivo (a API exige) e confirma. */
function CancelBox({ entry, onDone, onBack }) {
  const [reason, setReason] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setSaving(true);
    try {
      await cancelCashEntry(entry.id, reason);
      onDone();
    } catch (err) {
      // Ex.: 409 "Este lançamento é de um caixa já fechado. Para corrigi-lo, cancele primeiro o fechamento..."
      setError(toUserError(err).message);
      setSaving(false);
    }
  }

  return (
    <form className="admin-cash__cancel" onSubmit={handleSubmit}>
      <h2>Cancelar lançamento</h2>
      <p>{entry.tipoRotulo} de {formatMoney(entry.valor)}. O lançamento não some: fica registrado como cancelado.</p>
      <label>Motivo (obrigatório)
        <input value={reason} onChange={(e) => setReason(e.target.value)} maxLength={200} minLength={3} required autoFocus />
      </label>
      {error && <p className="admin-cash__error" role="alert">{error}</p>}
      <div className="admin-cash__cancel-actions">
        <Button type="submit" disabled={saving}>{saving ? 'Cancelando…' : 'Confirmar cancelamento'}</Button>
        <Button variant="ghost" onClick={onBack} disabled={saving}>Voltar</Button>
      </div>
    </form>
  );
}
