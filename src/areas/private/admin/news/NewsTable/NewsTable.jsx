import Button from '@/shared/components/Button/Button';
import { formatDateTime, kindLabel } from '@/shared/news/newsKinds';
import './NewsTable.css';

/**
 * Situação de uma novidade, do ponto de vista do cliente:
 *  - escondida -> "Escondida"; data futura -> "Agendada"; senão "Publicada".
 */
function situation(item) {
  if (!item.active) return 'Escondida';
  return new Date(item.publishedAt) > new Date() ? 'Agendada' : 'Publicada';
}

/**
 * Lista do painel: título, tipo, data de publicação, situação e ações.
 * @param {Array} items - Resposta de GET /news/all.
 */
export default function NewsTable({ items, onEdit, onToggle }) {
  if (items.length === 0) {
    return <p className="news-table__empty">Nenhuma novidade cadastrada ainda.</p>;
  }

  return (
    <div className="news-table__wrap">
      <table className="news-table">
        <thead>
          <tr><th>Título</th><th>Tipo</th><th>Publicação</th><th>Situação</th><th>Ações</th></tr>
        </thead>
        <tbody>
          {items.map((n) => (
            <tr key={n.id} className={n.active ? '' : 'news-table__row--hidden'}>
              <td data-label="Novidade"><strong>{n.title}</strong><small>{n.summary}</small></td>
              <td data-label="Tipo">{kindLabel(n.kind)}</td>
              <td data-label="Publicação">{formatDateTime(n.publishedAt)}</td>
              <td data-label="Situação">{situation(n)}</td>
              <td className="news-table__actions" data-label="Ações">
                <Button variant="ghost" onClick={() => onEdit(n)}>Editar</Button>
                <Button variant="ghost" onClick={() => onToggle(n)}>{n.active ? 'Excluir' : 'Reativar'}</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
