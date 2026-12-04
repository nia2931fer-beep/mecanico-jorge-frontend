import { useCallback, useEffect, useState } from 'react';
import { API_URL, getJson, isAbort } from '@/shared/services/api';
import { HttpError, toUserError } from '@/shared/errors/HttpError';
import { PRODUCTS } from './products.data';

/**
 * Carrega o catálogo de produtos.
 *  - Com API (VITE_API_URL): GET /products, com estados de carregando e de erro (503/504/502...).
 *  - Sem API: usa os dados locais, instantaneamente.
 * @returns {{status: 'loading'|'success'|'error', products: Array, error: {status:number,message:string}|null, retry: Function}}
 */
export function useProducts() {
  const [state, setState] = useState(() => (
    API_URL ? { status: 'loading', products: [], error: null } : { status: 'success', products: PRODUCTS, error: null }
  ));
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!API_URL) return undefined;
    const controller = new AbortController();
    setState((current) => ({ ...current, status: 'loading', error: null }));

    getJson('/products', { signal: controller.signal })
      .then((data) => {
        // Resposta que não é uma lista = servidor devolveu algo inesperado → 502
        if (!Array.isArray(data)) throw new HttpError(502);
        setState({ status: 'success', products: data, error: null });
      })
      .catch((error) => {
        if (isAbort(error)) return; // componente saiu da tela: ignorar
        setState({ status: 'error', products: [], error: toUserError(error) });
      });

    return () => controller.abort('cancel');
  }, [attempt]);

  // Tenta carregar de novo (botão "Tentar novamente")
  const retry = useCallback(() => setAttempt((n) => n + 1), []);

  return { ...state, retry };
}
