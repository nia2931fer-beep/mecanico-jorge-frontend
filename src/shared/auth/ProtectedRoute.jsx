import { Outlet, useLocation } from 'react-router-dom';
import ErrorPage from '@/shared/errors/ErrorPage/ErrorPage';
import { useAuth } from './AuthContext';

/**
 * Guarda de rota da área privada. Mostra o ERRO CERTO em vez de uma tela vazia:
 *  - 401 Unauthorized: não está logado → botão "Entrar" (volta para cá depois do login)
 *  - 403 Forbidden:    está logado, mas o papel (role) não tem acesso a esta rota
 * @prop {string[]} [roles] - Papéis permitidos (ex.: ['admin']). Sem isso, qualquer usuário logado entra.
 */
export default function ProtectedRoute({ roles }) {
  const { isAuthenticated, user } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return (
      <ErrorPage
        code={401}
        actions={[
          { label: 'Entrar', to: '/login', state: { from: location } },
          { label: 'Voltar ao início', to: '/' },
        ]}
      />
    );
  }

  if (roles && !roles.includes(user?.role)) {
    return (
      <ErrorPage
        code={403}
        actions={[
          { label: 'Ir para minha conta', to: '/conta' },
          { label: 'Voltar ao início', to: '/', variant: 'outline' },
        ]}
      />
    );
  }

  return <Outlet />;
}
