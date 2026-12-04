import { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '@/shared/components/Button/Button';
import { register } from '@/shared/auth/authService';
import { isValidEmail } from '@/shared/utils/formatters';
import { toUserError } from '@/shared/errors/HttpError';
import { getErrorInfo } from '@/shared/errors/errorCatalog';
import { usePageTitle } from '@/shared/hooks/usePageTitle';
import './RegisterPage.css';

const EMPTY_VALUES = {
  name: '',
  email: '',
  password: '',
  passwordConfirmation: '',
};

function validate(values) {
  const errors = {};
  const name = values.name.trim();

  if (!name) errors.name = 'Informe seu nome.';
  else if (name.length > 120) errors.name = 'O nome pode ter no máximo 120 caracteres.';

  if (!isValidEmail(values.email)) errors.email = 'Informe um e-mail válido.';

  if (values.password.length < 6) {
    errors.password = 'A senha precisa ter pelo menos 6 caracteres.';
  } else if (new TextEncoder().encode(values.password).length > 72) {
    errors.password = 'A senha pode ter no máximo 72 bytes.';
  }

  if (values.passwordConfirmation !== values.password) {
    errors.passwordConfirmation = 'As senhas não conferem.';
  }

  return errors;
}

export default function RegisterPage() {
  usePageTitle('Criar conta');

  const [values, setValues] = useState(EMPTY_VALUES);
  const [errors, setErrors] = useState({});
  const [failure, setFailure] = useState(null);
  const [registered, setRegistered] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    setFailure(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (loading) return;

    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setLoading(true);
    try {
      await register(values);
      setValues({ ...EMPTY_VALUES, name: values.name.trim(), email: values.email.trim() });
      setRegistered(true);
    } catch (error) {
      setFailure(toUserError(error));
    } finally {
      setLoading(false);
    }
  };

  if (registered) {
    return (
      <section className="register-page container fill">
        <div className="login-card register-card register-card--success" role="status">
          <h1>Conta criada!</h1>
          <p>Seu cadastro foi concluído. Entre com seu e-mail e senha para acessar sua conta.</p>
          <Button to="/login" block>Ir para o login</Button>
        </div>
      </section>
    );
  }

  return (
    <section className="register-page container fill">
      <form className="login-card register-card" onSubmit={handleSubmit} noValidate>
        <h1>Criar conta</h1>
        <p className="register-card__sub">Preencha seus dados para acessar a área do cliente.</p>

        <label className="login-card__field" htmlFor="register-name">
          <span>Nome</span>
          <input
            id="register-name"
            name="name"
            type="text"
            placeholder="Seu nome completo"
            autoComplete="name"
            maxLength={120}
            value={values.name}
            onChange={handleChange}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'register-name-error' : undefined}
          />
          {errors.name && <small id="register-name-error" role="alert">{errors.name}</small>}
        </label>

        <label className="login-card__field" htmlFor="register-email">
          <span>E-mail</span>
          <input
            id="register-email"
            name="email"
            type="email"
            placeholder="E-mail"
            autoComplete="email"
            value={values.email}
            onChange={handleChange}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'register-email-error' : undefined}
          />
          {errors.email && <small id="register-email-error" role="alert">{errors.email}</small>}
        </label>

        <label className="login-card__field" htmlFor="register-password">
          <span>Senha</span>
          <input
            id="register-password"
            name="password"
            type="password"
            placeholder="Mínimo de 6 caracteres"
            autoComplete="new-password"
            value={values.password}
            onChange={handleChange}
            aria-invalid={!!errors.password}
            aria-describedby={errors.password ? 'register-password-error' : undefined}
          />
          {errors.password && <small id="register-password-error" role="alert">{errors.password}</small>}
        </label>

        <label className="login-card__field" htmlFor="register-password-confirmation">
          <span>Confirme a senha</span>
          <input
            id="register-password-confirmation"
            name="passwordConfirmation"
            type="password"
            placeholder="Digite a senha novamente"
            autoComplete="new-password"
            value={values.passwordConfirmation}
            onChange={handleChange}
            aria-invalid={!!errors.passwordConfirmation}
            aria-describedby={errors.passwordConfirmation ? 'register-confirmation-error' : undefined}
          />
          {errors.passwordConfirmation && (
            <small id="register-confirmation-error" role="alert">{errors.passwordConfirmation}</small>
          )}
        </label>

        <Button type="submit" block disabled={loading} className="login-card__submit">
          {loading ? 'Criando conta...' : 'Criar conta'}
        </Button>

        {failure && (
          <p className="login-card__error" role="alert">
            <strong>Erro {failure.status}:</strong> {failure.message || getErrorInfo(failure.status).message}
          </p>
        )}

        <p className="login-card__signup">
          Já tem uma conta? <Link to="/login">Entrar</Link>
        </p>
      </form>
    </section>
  );
}
