import { useNavigate } from 'react-router-dom';
import { useAuthViewModel } from './useAuthViewModel';

export function AuthView() {
  const vm = useAuthViewModel();
  const navigate = useNavigate();

  return (
    <main className="page auth-page">
      <form
        className="auth-card"
        onSubmit={async (event) => {
          event.preventDefault();
          await vm.handleSubmit();
          navigate('/');
        }}
      >
        <h1>{vm.mode === 'login' ? 'Welcome back' : 'Create account'}</h1>
        <label>
          Email
          <input
            type="email"
            value={vm.email}
            onChange={(event) => vm.setEmail(event.target.value)}
            required
          />
        </label>
        <label>
          Password
          <input
            type="password"
            value={vm.password}
            onChange={(event) => vm.setPassword(event.target.value)}
            minLength={6}
            required
          />
        </label>
        {vm.error && <p className="error" role="alert">{vm.error}</p>}
        <button disabled={vm.loading} type="submit">
          {vm.loading
            ? 'Please wait…'
            : vm.mode === 'login'
              ? 'Sign in'
              : 'Create account'}
        </button>
        <button
          className="link-button"
          type="button"
          onClick={vm.toggleMode}
        >
          {vm.mode === 'login'
            ? 'Need an account? Register'
            : 'Already have an account? Sign in'}
        </button>
      </form>
    </main>
  );
}
