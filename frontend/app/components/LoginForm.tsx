'use client';

import { useState } from 'react';

function validateEmail(value: string): string {
  if (!value.trim()) return 'Digite o seu e-mail.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) return 'Esse e-mail não parece válido.';
  return '';
}

function validatePassword(value: string): string {
  if (!value) return 'Digite a sua senha.';
  return '';
}

export default function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [touched, setTouched] = useState({ email: false, password: false });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const eErr = validateEmail(email);
    const pErr = validatePassword(password);
    setEmailError(eErr);
    setPasswordError(pErr);
    setTouched({ email: true, password: true });
    if (eErr || pErr) return;
    // TODO: chamar API de autenticação
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="form-stack">

        {/* E-mail */}
        <div className="field-group">
          <label htmlFor="email" className="field-label">
            E-mail
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="seu@email.com"
            value={email}
            className={`field-input${emailError ? ' field-input--error' : ''}`}
            aria-describedby={emailError ? 'email-error' : undefined}
            aria-invalid={emailError ? true : undefined}
            onChange={(e) => {
              setEmail(e.target.value);
              if (touched.email) setEmailError(validateEmail(e.target.value));
            }}
            onBlur={() => {
              setTouched((t) => ({ ...t, email: true }));
              setEmailError(validateEmail(email));
            }}
          />
          {emailError && (
            <span id="email-error" role="alert" className="field-error">
              {emailError}
            </span>
          )}
        </div>

        {/* Senha */}
        <div className="field-group">
          <label htmlFor="password" className="field-label">
            Senha
          </label>
          <div className="field-wrapper">
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              placeholder="••••••••"
              value={password}
              className={`field-input field-input--padded${passwordError ? ' field-input--error' : ''}`}
              aria-describedby={passwordError ? 'password-error' : undefined}
              aria-invalid={passwordError ? true : undefined}
              onChange={(e) => {
                setPassword(e.target.value);
                if (touched.password) setPasswordError(validatePassword(e.target.value));
              }}
              onBlur={() => {
                setTouched((t) => ({ ...t, password: true }));
                setPasswordError(validatePassword(password));
              }}
            />
            <button
              type="button"
              className="field-toggle-btn"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
            >
              {showPassword ? <EyeOffIcon /> : <EyeIcon />}
              <span>{showPassword ? 'Ocultar' : 'Mostrar'}</span>
            </button>
          </div>
          {passwordError && (
            <span id="password-error" role="alert" className="field-error">
              {passwordError}
            </span>
          )}
        </div>

        {/* Esqueci a senha */}
        <a href="/recuperar-senha" className="forgot-link">
          Esqueci minha senha
        </a>

        {/* Entrar */}
        <button type="submit" className="btn-primary">
          Entrar
        </button>

        {/* Divisor */}
        <div className="divider" aria-hidden="true">
          <div className="divider__line" />
          <span className="divider__text">ainda não tem conta?</span>
          <div className="divider__line" />
        </div>

        {/* Criar conta */}
        <button type="button" className="btn-outline">
          Criar conta
        </button>

      </div>
    </form>
  );
}

function EyeIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function EyeOffIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  );
}
