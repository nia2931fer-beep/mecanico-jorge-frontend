import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Button from '@/shared/components/Button/Button';
import { useAuth } from '@/shared/auth/AuthContext';
import { isValidEmail } from '@/shared/utils/formatters';
import { toUserError } from '@/shared/errors/HttpError';
import { getErrorInfo } from '@/shared/errors/errorCatalog';
import googleLogo from '@/shared/assets/google.png';
import './LoginForm.css';

/**
 * Cartão de login (e-mail + senha, "Entre com Google" e link de cadastro).
 * Fluxo: validar → useAuth().signIn → ir para /conta (ou a página que foi barrada antes).
 * Erros sempre aparecem com o código: 401 senha errada, 503/504 servidor fora, etc.
 * @param {string} [notice] - Aviso no topo (ex.: "Entre para acessar /conta").
 */
export default function LoginForm({ notice = '' }) {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from?.pathname || '/conta';

  const [values, setValues] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [failure, setFailure] = useState(null); // { status, message }
  const [loading, setLoading] = useState(false);

  // Atualiza o campo digitado e limpa seus erros
  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    setFailure(null);
  };

  // Regras de validação do formulário
  const validate = () => {
    const found = {};
    if (!isValidEmail(values.email)) found.email = 'Informe um e-mail válido.';
    if (values.password.length < 6) found.password = 'A senha tem no mínimo 6 caracteres.';
    return found;
  };

  // Envia as credenciais se o formulário estiver válido
  const handleSubmit = async (event) => {
    event.preventDefault();
    if (loading) return;
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setLoading(true);
    try {
      await signIn(values);
      navigate(redirectTo, { replace: true });
    } catch (error) {
      setFailure(toUserError(error));
      setLoading(false);
    }
  };

  // "Entre com Google" ainda não existe: responde 501 na própria tela (sem página em branco)
  const handleGoogle = () => setFailure({ status: 501, message: 'O login com Google ainda não está disponível.' });

  return (
    <form className="login-card" onSubmit={handleSubmit} noValidate>
      <h2>Entrar</h2>
      <p className="login-card__sub">Acesse sua conta para continuar.</p>
      {notice && <p className="login-card__notice" role="status">{notice}</p>}

      <label className="login-card__field">
        <span className="sr-only">E-mail</span>
        <input name="email" type="email" placeholder="E-mail" autoComplete="email" value={values.email} onChange={handleChange} aria-invalid={!!errors.email} />
        {errors.email && <small role="alert">{errors.email}</small>}
      </label>

      <label className="login-card__field">
        <span className="sr-only">Senha</span>
        <input name="password" type="password" placeholder="Senha" autoComplete="current-password" value={values.password} onChange={handleChange} aria-invalid={!!errors.password} />
        {errors.password && <small role="alert">{errors.password}</small>}
      </label>

      <Button type="submit" block disabled={loading} className="login-card__submit">{loading ? 'Entrando...' : 'Entrar'}</Button>
      {failure && (
        <p className="login-card__error" role="alert">
          <strong>Erro {failure.status}:</strong> {failure.message || getErrorInfo(failure.status).message}
        </p>
      )}

      <Link to="/recuperar-senha" className="login-card__link">Esqueceu sua senha?</Link>

      <div className="login-card__divider"><span>OU</span></div>

      <button type="button" className="login-card__google" onClick={handleGoogle}>
        <img src={googleLogo} alt="" width="22" height="22" /> Entre com Google
      </button>

      <p className="login-card__signup">
        Não tem uma conta? <Link to="/cadastro">Cadastre-se</Link>
      </p>
    </form>
  );
}
