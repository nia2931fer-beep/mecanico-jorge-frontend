import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header/Header';
import Footer from './Footer/Footer';
import ScrollToTop from '@/shared/components/ScrollToTop';
import OfflineBanner from '@/shared/components/OfflineBanner/OfflineBanner';
import ErrorBoundary from '@/shared/errors/ErrorBoundary';

/**
 * Moldura das telas de CONTA (login e área privada): cabeçalho com ícones e rodapé de direitos reservados.
 * O ErrorBoundary fica DENTRO do layout: se uma página quebrar, o cabeçalho e o
 * rodapé continuam na tela e o usuário vê o erro 500 em vez de uma página em branco.
 */
export default function AccountLayout() {
  const { pathname } = useLocation();
  return (
    <div className="app-shell">
      <ScrollToTop />
      <OfflineBanner />
      <Header variant="account" />
      <main id="conteudo" tabIndex={-1}>
        <ErrorBoundary resetKey={pathname}>
          <Outlet />
        </ErrorBoundary>
      </main>
      <Footer variant="copyright" />
    </div>
  );
}
