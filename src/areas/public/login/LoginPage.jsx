import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/shared/auth/AuthContext';
import { usePageTitle } from '@/shared/hooks/usePageTitle';
import LoginIntro from './LoginIntro/LoginIntro';
import LoginForm from './LoginForm/LoginForm';
import './LoginPage.css';

/**
 * Página de login (pública, porta de entrada da área privada).
 *  - Quem já está logado é levado direto para /conta.
 *  - Se veio de uma página protegida (erro 401), mostra um aviso explicando o motivo.
 */
export default function LoginPage() {
  usePageTitle('Entrar');
  const { isAuthenticated } = useAuth();
  const location = useLocation();
  const from = location.state?.from?.pathname;

  if (isAuthenticated) return <Navigate to="/conta" replace />;

  return (
    <section className="login container fill">
      <LoginIntro />
      <LoginForm notice={from ? `Entre na sua conta para acessar ${from}.` : ''} />
    </section>
  );
}
