import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ImageOff } from 'lucide-react';
import './ProductShelf.css';

/**
 * Card VERTICAL de um produto (foto em cima, nome, botão), próprio das prateleiras.
 * O ProductCard antigo (foto ao lado do texto) continua existindo; este é mais estreito,
 * para caberem vários lado a lado numa linha só.
 * A foto, o nome e o botão levam para /produtos/:id.
 */
export default function ShelfCard({ product }) {
  const { id, name, image } = product;
  const [imageFailed, setImageFailed] = useState(!image);
  const to = `/produtos/${id}`;

  return (
    <article className="shelf-card">
      {/* A foto também é clicável, mas fica fora do teclado/leitor de tela (tabIndex -1 + aria-hidden):
          o link do nome e o botão já levam ao mesmo lugar. */}
      <Link to={to} className="shelf-card__media" tabIndex={-1} aria-hidden="true">
        {imageFailed
          ? <span className="shelf-card__fallback" role="img" aria-label={`Sem foto de ${name}`}><ImageOff size={30} /></span>
          : <img src={image} alt="" loading="lazy" onError={() => setImageFailed(true)} />}
      </Link>
      <h3 className="shelf-card__name"><Link to={to}>{name}</Link></h3>
      <Link to={to} className="shelf-card__btn">Ver mais</Link>
    </article>
  );
}
