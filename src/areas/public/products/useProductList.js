import { useCallback, useEffect, useState } from 'react';
import { API_URL, getJson, isAbort } from '@/shared/services/api';
import { HttpError, toUserError } from '@/shared/errors/HttpError';
import { PRODUCTS } from './products.data';

/**
 * Carrega a lista de produtos ATIVOS para a página Produtos.
 *  - Com API (VITE_API_URL): GET /products (cada produto já traz `section`).
 *  - Sem API: usa os dados locais (products.data.js); produto sem seção cai em "Outros".
 *
 * @returns {{status: 'loading'|'success'|'error', products: Array, error: {status:number,message:string}|null, retry: Function}}
 */
export function useProductList() {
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
        if (!Array.isArray(data)) throw new HttpError(502); // a API tem que mandar um array
        setState({ status: 'success', products: data, error: null });
      })
      .catch((error) => {
        if (isAbort(error)) return; // saiu da página: ignora
        setState({ status: 'error', products: [], error: toUserError(error) });
      });

    return () => controller.abort('cancel');
  }, [attempt]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);
  return { ...state, retry };
}
