import ThemeToggle from './components/ThemeToggle';
import LoginForm from './components/LoginForm';

export default function LoginPage() {
  return (
    <main className="login-page">

      {/* Painel esquerdo — marca */}
      <div className="login-brand" aria-hidden="true">
        <span className="login-brand__watermark">柱</span>
        <div className="login-brand__kanji">柱</div>
        <div className="login-brand__name">Hashira</div>
        <div className="login-brand__divider">
          <div className="login-brand__divider-line" />
          <div className="login-brand__divider-dot" />
          <div className="login-brand__divider-line" />
        </div>
        <p className="login-brand__slogan">O pilar que sustenta o seu negócio.</p>
      </div>

      {/* Painel direito — formulário */}
      <div className="login-form-panel">
        <div className="login-form-panel__topbar">
          <ThemeToggle />
        </div>

        <div className="login-form-panel__content">
          <div className="login-form-panel__inner animate-form-enter">

            {/* Logo compacta — só no mobile */}
            <div className="login-mobile-logo" aria-hidden="true">
              <span className="login-mobile-logo__kanji">柱</span>
              <span className="login-mobile-logo__name">Hashira</span>
            </div>

            <h1 className="login-title">Entrar</h1>
            <p className="login-subtitle">Acesse a sua conta para continuar.</p>

            <LoginForm />
          </div>
        </div>
      </div>

    </main>
  );
}
