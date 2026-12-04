import { useEffect } from 'react';

const SITE_NAME = 'Mecânico Jorge Auto Peças';

/**
 * Define o título da aba do navegador: "Página | Mecânico Jorge Auto Peças".
 * Sem argumento, usa só o nome do site (página inicial).
 * @param {string} [title]
 */
export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE_NAME}` : SITE_NAME;
  }, [title]);
}
