import { Package, CalendarCheck, UserRound, Wallet } from 'lucide-react';
import Button from '@/shared/components/Button/Button';
import { useAuth } from '@/shared/auth/AuthContext';
import ClientAreaHeader from './ClientAreaHeader/ClientAreaHeader';
import ClientSection from './ClientSection/ClientSection';
import { usePageTitle } from '@/shared/hooks/usePageTitle';
import './ClientAreaPage.css';

/**
 * Primeira tela da área logada (/conta). Serve cliente e administrador, mas mostra coisas diferentes:
 *
 *  - CLIENTE: "Meus pedidos", "Meus agendamentos" e "Meus dados".
 *  - ADMINISTRADOR (Dia 12): só "Meus dados" e o atalho "Caixa da loja". Pedidos e agendamentos
 *    são coisas de cliente; o administrador gerencia a loja.
 *
 * Esconder os cartões é só conforto: quem protege o caixa de verdade é a API (401/403) e o
 * ProtectedRoute de /admin.
 * TODO: trocar os estados vazios por dados reais vindos da API.
 */
export default function ClientAreaPage() {
  usePageTitle('Minha conta');
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';

  return (
    <section className="client-area container fill">
      <ClientAreaHeader />

      <div className="client-area__grid">
        {isAdmin ? (
          <ClientSection icon={Wallet} title="Caixa da loja" emptyText="Abertura, entradas, saídas, fechamento e a planilha do Excel.">
            <Button to="/admin/caixa" variant="outline">Gerenciar o caixa</Button>
          </ClientSection>
        ) : (
          <>
            <ClientSection icon={Package} title="Meus pedidos" emptyText="Você ainda não fez nenhum pedido.">
              <Button to="/produtos" variant="outline">Ver produtos</Button>
            </ClientSection>

            <ClientSection icon={CalendarCheck} title="Meus agendamentos" emptyText="Nenhum serviço agendado.">
              <Button to="/contato" variant="outline">Agendar serviço</Button>
            </ClientSection>
          </>
        )}

        <ClientSection icon={UserRound} title="Meus dados">
          <dl className="client-area__data">
            <dt>Nome</dt><dd>{user?.name || 'Não informado'}</dd>
            <dt>E-mail</dt><dd>{user?.email}</dd>
          </dl>
        </ClientSection>
      </div>
    </section>
  );
}
