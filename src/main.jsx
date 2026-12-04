import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
// Estilos globais PRIMEIRO: o CSS dos componentes (importado depois) precisa vencer as regras genéricas
import '@/shared/styles/tokens.css';
import '@/shared/styles/global.css';
import App from './App';
import { AuthProvider } from '@/shared/auth/AuthContext';
import ErrorBoundary from '@/shared/errors/ErrorBoundary';

// Ponto de entrada. O ErrorBoundary externo é a última barreira contra tela em branco.
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <ErrorBoundary>
        <AuthProvider>
          <App />
        </AuthProvider>
      </ErrorBoundary>
    </BrowserRouter>
  </React.StrictMode>
);
