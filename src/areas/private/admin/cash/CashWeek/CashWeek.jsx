import { Ban } from 'lucide-react';
import Button from '@/shared/components/Button/Button';
import { describeDifference, formatDay, formatMoney, formatTime } from '../cashFormat';
import './CashWeek.css';

/**
 * Uma SEMANA do caixa: totais no topo e, embaixo, a tabela de lançamentos.
 * É um <details>: o painel abre sozinho a semana de hoje e deixa as outras fechadas.
 *
 * @param {object} week - Um item de `semanas` de GET /caixa/mes.
 * @param {boolean} defaultOpen - Começa aberta?
 * @param {(entry: object) => void} onCancel - Pede para cancelar um lançamento.
 */
export default function CashWeek({ week, defaultOpen, onCancel }) {
  const { totais: totals } = week;

  return (
    <details className="cash-week" open={defaultOpen}>
      <summary>
        <strong>Semana {week.numero}</strong>
        <span>{formatDay(week.inicio)} a {formatDay(week.fim)}</span>
        <span className="cash-week__count">{week.movimentos.length === 0 ? 'sem lançamentos' : `${week.movimentos.length} lançamento(s)`}</span>
      </summary>

      <dl className="cash-week__totals">
        <div><dt>Aberturas</dt><dd>{formatMoney(totals.aberturas)}</dd></div>
        <div><dt>Entradas</dt><dd>{formatMoney(totals.entradas)}</dd></div>
        <div><dt>Saídas</dt><dd>{formatMoney(totals.saidas)}</dd></div>
        <div><dt>Fechamentos (contado)</dt><dd>{formatMoney(totals.fechamentos)}</dd></div>
        <div><dt>Esperado</dt><dd>{formatMoney(totals.esperado)}</dd></div>
        <div>
          <dt>Diferença</dt>
          <dd className={totals.diferenca < 0 ? 'is-negative' : totals.diferenca > 0 ? 'is-positive' : ''}>{formatMoney(totals.diferenca)}</dd>
        </div>
      </dl>

      {week.movimentos.length > 0 && (
        <div className="cash-week__wrap">
          <table className="cash-week__table">
            <thead>
              <tr><th>Dia</th><th>Tipo</th><th>Valor</th><th>Saldo após</th><th>Descrição</th><th>Por</th><th /></tr>
            </thead>
            <tbody>
              {week.movimentos.map((m) => (
                <tr key={m.id} className={m.cancelado ? 'is-cancelled' : ''}>
                  <td>{formatDay(m.dia)}<small>{formatTime(m.criadoEm)}</small></td>
                  <td>{m.tipoRotulo}</td>
                  <td className={`cash-week__value cash-week__value--${m.tipo}`}>
                    {m.tipo === 'saida' ? '−' : ''}{formatMoney(m.valor)}
                  </td>
                  <td>{m.cancelado ? '—' : formatMoney(m.saldoApos)}</td>
                  <td>
                    {m.descricao || '—'}
                    {m.tipo === 'fechamento' && !m.cancelado && (
                      <small className={m.diferenca < 0 ? 'is-negative' : m.diferenca > 0 ? 'is-positive' : ''}>
                        Esperado {formatMoney(m.esperado)} · {describeDifference(m.diferenca)}
                      </small>
                    )}
                    {m.cancelado && <small>Cancelado por {m.canceladoPor}: {m.motivoCancelamento}</small>}
                  </td>
                  <td>{m.usuarioNome}</td>
                  <td>
                    {!m.cancelado && (
                      <Button variant="ghost" onClick={() => onCancel(m)} aria-label={`Cancelar ${m.tipoRotulo}`}>
                        <Ban size={14} aria-hidden="true" /> Cancelar
                      </Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </details>
  );
}
