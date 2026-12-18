import { useEffect, useState } from 'react';
import { API_URL, getJson, isAbort } from '@/shared/services/api';

/**
 * Carrega os posts do Instagram da oficina (GET /instagram/posts).
 *
 * Estados (`status`):
 *  - 'loading'      : buscando;
 *  - 'ready'        : veio pelo menos um post (mostra o carrossel);
 *  - 'empty'        : a API respondeu, mas sem posts (token vazio, vencido ou perfil sem posts);
 *  - 'unavailable'  : a API não respondeu / não há API configurada.
 *
 * Em 'empty' e 'unavailable' o carrossel simplesmente NÃO aparece e o botão
 * "Ver no Instagram" continua lá: o Instagram é um enfeite, não pode quebrar a página.
 */
export function useInstagram() {
  const [state, setState] = useState(() => ({
    status: API_URL ? 'loading' : 'unavailable',
    posts: [],
    profileUrl: null,
  }));

  useEffect(() => {
    if (!API_URL) return undefined;
    const controller = new AbortController();

    getJson('/instagram/posts', { signal: controller.signal })
      .then((data) => {
        const posts = Array.isArray(data?.posts) ? data.posts : [];
        setState({
          status: posts.length > 0 ? 'ready' : 'empty',
          posts,
          profileUrl: typeof data?.perfilUrl === 'string' ? data.perfilUrl : null,
        });
      })
      .catch((error) => {
        if (isAbort(error)) return; // saiu da página: ignora
        setState({ status: 'unavailable', posts: [], profileUrl: null });
      });

    return () => controller.abort('cancel');
  }, []);

  return state;
}
