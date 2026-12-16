import { useState } from 'react';
import Button from '@/shared/components/Button/Button';
import { toUserError } from '@/shared/errors/HttpError';
import { addCashEntry } from '../adminCashService';
import { TYPE_LABELS, formatMoney, parseMoney } from '../cashFormat';
import './CashForm.css';

/**
 * Formulário de LANÇAMENTO do caixa: tipo + valor + descrição.
 *
 * O campo "Tipo" mostra só o que a API permite NESTE momento (status.tiposPermitidos):
 *   caixa fechado -> só "Abertura de caixa";
 *   caixa aberto  -> "Entrada", "Saída" e "Fechamento".
 * Isto é só conforto: quem garante a regra é a API (ela devolve 409 se alguém tentar o impossível).
 *
 * @param {{aberto: boolean, saldo: number, tiposPermitidos: string[]}} status - GET /caixa/situacao.
 * @param {(entry: object) => void} onSaved - Chamado quando o lançamento foi gravado.
 */
export default function CashForm({ status, onSaved }) {
  const allowed = status.tiposPermitidos;
  const [chosen, setChosen] = useState('');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  // Se o tipo escolhido deixou de ser permitido (ex.: acabou de abrir o caixa), usa o primeiro permitido.
  const type = allowed.includes(chosen) ? chosen : allowed[0];
  const isClosing = type === 'fechamento';

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    const value = parseMoney(amount);
    if (value === null) {
      setError('Digite um valor válido, por exemplo 100 ou 100,50.');
      return;
    }
    setSaving(true);
    try {
      const entry = await addCashEntry({ type, amount: value, description });
      setAmount('');
      setDescription('');
      onSaved(entry);
    } catch (err) {
      setError(toUserError(err).message); // mensagem em português da API (ex.: "O caixa está fechado...")
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="cash-form" onSubmit={handleSubmit}>
      <h2>Novo lançamento</h2>

      <label>Tipo
        <select value={type} onChange={(e) => setChosen(e.target.value)}>
          {allowed.map((t) => <option key={t} value={t}>{TYPE_LABELS[t] ?? t}</option>)}
        </select>
      </label>

      <label>{isClosing ? 'Valor contado no caixa (R$)' : 'Valor (R$)'}
        <input
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          inputMode="decimal"
          placeholder="0,00"
          autoComplete="off"
          required
        />
        {isClosing && (
          <small>Conte o dinheiro e digite o total. O sistema compara com o esperado ({formatMoney(status.saldo)}) e mostra a diferença.</small>
        )}
      </label>

      <label>Descrição (opcional)
        <input
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          maxLength={200}
          placeholder={type === 'saida' ? 'Ex.: compra de café' : type === 'entrada' ? 'Ex.: venda de óleo' : ''}
        />
      </label>

      {error && <p className="cash-form__error" role="alert">{error}</p>}

      <div className="cash-form__actions">
        <Button type="submit" disabled={saving}>{saving ? 'Lançando…' : 'Lançar'}</Button>
      </div>
    </form>
  );
}
