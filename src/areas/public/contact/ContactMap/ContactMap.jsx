import { useState } from 'react';
import { CONTACT } from '@/shared/data/site';
import staticMap from '../images/mapa-estatico.jpg';
import './ContactMap.css';

/**
 * Mapa da oficina.
 * Camadas: (1) imagem estática do mapa, sempre visível por baixo; (2) iframe do Google Maps,
 * que aparece por cima quando termina de carregar. Se o usuário estiver offline ou o Google
 * for bloqueado, a imagem estática + o link "Abrir no Google Maps" continuam funcionando —
 * nunca um quadro em branco.
 */
export default function ContactMap() {
  const [loaded, setLoaded] = useState(false);
  const query = encodeURIComponent(CONTACT.mapQuery);

  return (
    <div className="contact-map">
      <img className="contact-map__static" src={staticMap} alt="" aria-hidden="true" />
      <iframe
        className={loaded ? 'is-loaded' : ''} title="Localização da oficina no mapa"
        src={`https://www.google.com/maps?q=${query}&output=embed`}
        loading="lazy" referrerPolicy="no-referrer-when-downgrade" onLoad={() => setLoaded(true)}
      />
      {!loaded && (
        <a className="contact-map__open" href={`https://www.google.com/maps/search/?api=1&query=${query}`} target="_blank" rel="noopener noreferrer">
          Abrir no Google Maps
        </a>
      )}
    </div>
  );
}
