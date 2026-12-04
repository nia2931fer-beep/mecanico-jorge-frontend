import { Component } from 'react';
import ErrorPage from './ErrorPage/ErrorPage';

/**
 * "Rede de segurança" do React: se qualquer componente filho lançar um erro
 * durante a renderização, mostra a página 500 em vez de uma tela em branco.
 * Precisa ser classe porque só classes implementam getDerivedStateFromError.
 *
 * @prop {any} resetKey - Quando muda (ex.: a rota), o erro é limpo e a página tenta renderizar de novo.
 */
export default class ErrorBoundary extends Component {
  state = { hasError: false };

  // Chamado pelo React quando um filho quebra → liga o modo de erro
  static getDerivedStateFromError() {
    return { hasError: true };
  }

  // Ponto para enviar o erro a um serviço de monitoramento (Sentry etc.)
  componentDidCatch(error, info) {
    console.error('[ErrorBoundary]', error, info?.componentStack);
  }

  // Ao navegar para outra rota, tenta de novo
  componentDidUpdate(prevProps) {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) this.setState({ hasError: false });
  }

  render() {
    if (!this.state.hasError) return this.props.children;
    return (
      <ErrorPage
        code={500}
        actions={[
          { label: 'Recarregar página', onClick: () => window.location.reload() },
          { label: 'Voltar ao início', to: '/' },
        ]}
      />
    );
  }
}
