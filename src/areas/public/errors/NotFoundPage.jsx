import ErrorPage from '@/shared/errors/ErrorPage/ErrorPage';

/**
 * 404 — Rota que não existe. Oferece os caminhos mais úteis para o usuário voltar.
 */
export default function NotFoundPage() {
  return (
    <ErrorPage
      code={404}
      actions={[
        { label: 'Voltar ao início', to: '/' },
        { label: 'Ver serviços', to: '/servicos', variant: 'outline' },
      ]}
    />
  );
}
