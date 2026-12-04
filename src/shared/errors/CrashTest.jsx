/**
 * Página de TESTE (só em desenvolvimento): lança um erro de propósito para você
 * ver a página 500 do ErrorBoundary. Acesse /__teste-erro-500 com `npm run dev`.
 */
export default function CrashTest() {
  throw new Error('Erro de teste do ErrorBoundary');
}
