import { useEffect, useState } from 'react';
import './OfflineBanner.css';

/**
 * Faixa fixa no topo que aparece quando o navegador perde a internet
 * (e some sozinha quando volta). Evita o usuário achar que "o site quebrou".
 */
export default function OfflineBanner() {
  const [online, setOnline] = useState(() => (typeof navigator === 'undefined' ? true : navigator.onLine));

  useEffect(() => {
    const goOnline = () => setOnline(true);
    const goOffline = () => setOnline(false);
    window.addEventListener('online', goOnline);
    window.addEventListener('offline', goOffline);
    return () => {
      window.removeEventListener('online', goOnline);
      window.removeEventListener('offline', goOffline);
    };
  }, []);

  if (online) return null;
  return <div className="offline-banner" role="alert">Sem conexão com a internet. Algumas funções podem não funcionar.</div>;
}
