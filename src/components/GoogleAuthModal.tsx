import { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  KeyRound,
  Lock,
  Mail,
  User,
  UserPlus,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { verifyInvitationCode } from '../services/arenaService';
import { GmailSvg, OutlookSvg } from './BrandIcons';

export type OAuthProvider = 'gmail' | 'outlook';

interface GoogleAuthModalProps {
  isOpen: boolean;
  isLoading: boolean;
  isInviteAuthorized: boolean;
  contextHint?: string | null;
  onClose: () => void;
  onAuthorizeInvite: () => void;
  onContinueWithProvider: (provider: OAuthProvider) => Promise<void>;
}

type AuthScreen = 'login' | 'register' | 'recover';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function GoogleAuthModal({
  isOpen,
  isLoading,
  isInviteAuthorized,
  contextHint,
  onClose,
  onAuthorizeInvite,
  onContinueWithProvider,
}: GoogleAuthModalProps) {
  const [inviteCode, setInviteCode] = useState('');
  const [isVerifyingCode, setIsVerifyingCode] = useState(false);
  const [inviteError, setInviteError] = useState<string | null>(null);

  const [screen, setScreen] = useState<AuthScreen>('login');
  const [activeProvider, setActiveProvider] = useState<OAuthProvider | null>(null);

  // Vista 1: ACCEDER A MI CUENTA
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);

  // Vista 2: CREAR CUENTA
  const [regUsername, setRegUsername] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');
  const [regError, setRegError] = useState<string | null>(null);

  // Vista 3: RECUPERAR ACCESO
  const [recoverEmail, setRecoverEmail] = useState('');
  const [recoverError, setRecoverError] = useState<string | null>(null);
  const [recoverMessage, setRecoverMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setInviteCode('');
      setInviteError(null);
      setScreen('login');
      setActiveProvider(null);
      setLoginEmail('');
      setLoginPassword('');
      setLoginError(null);
      setRegUsername('');
      setRegEmail('');
      setRegPassword('');
      setRegConfirmPassword('');
      setRegError(null);
      setRecoverEmail('');
      setRecoverError(null);
      setRecoverMessage(null);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const switchScreen = (next: AuthScreen) => {
    setScreen(next);
    setLoginError(null);
    setRegError(null);
    setRecoverError(null);
    setRecoverMessage(null);
  };

  const handleVerifyInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    setInviteError(null);
    setIsVerifyingCode(true);
    try {
      const result = await verifyInvitationCode(inviteCode);
      if (!result.valid) {
        setInviteError(result.message);
        return;
      }
      setInviteCode('');
      setScreen('login');
      onAuthorizeInvite();
    } finally {
      setIsVerifyingCode(false);
    }
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginPassword('');
    setLoginError('Cuenta no encontrada. Iniciá sesión con Gmail o Outlook.');
  };

  const handleProviderOAuth = async (provider: OAuthProvider) => {
    if (!isInviteAuthorized || isLoading) return;
    setLoginError(null);
    setActiveProvider(provider);
    await onContinueWithProvider(provider);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const userTrim = regUsername.trim();
    const emailTrim = regEmail.trim();

    if (!userTrim || !emailTrim || !regPassword || !regConfirmPassword) {
      setRegError('Completá todos los campos para continuar.');
      return;
    }

    if (!EMAIL_PATTERN.test(emailTrim)) {
      setRegError('Ingresá un correo electrónico con formato válido.');
      return;
    }

    if (regPassword !== regConfirmPassword) {
      setRegError('Las contraseñas no coinciden.');
      return;
    }

    setRegPassword('');
    setRegConfirmPassword('');
    setRegError('Usá los botones de Gmail u Outlook para crear tu cuenta oficial.');
  };

  const handleRecoverSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRecoverError(null);
    setRecoverMessage(null);

    const emailTrim = recoverEmail.trim();
    if (!emailTrim) {
      setRecoverError('Ingresá tu correo electrónico.');
      return;
    }

    if (!EMAIL_PATTERN.test(emailTrim)) {
      setRecoverError('Ingresá un correo electrónico con formato válido.');
      return;
    }

    setRecoverMessage(
      'En minutos recibira un enlace de recuperacion en su bandeja de entrada.'
    );
  };

  const headerTitle = !isInviteAuthorized
    ? 'ACCESO DE JUGADOR'
    : screen === 'login'
      ? 'ACCEDER A MI CUENTA'
      : screen === 'register'
        ? 'CREAR CUENTA'
        : 'RECUPERAR ACCESO';

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/84 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="composio-auth-modal-title"
    >
      <button
        type="button"
        aria-label="Cerrar panel de acceso"
        onClick={onClose}
        className="absolute inset-0"
      />

      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
        className="glass-panel relative z-10 max-h-[92svh] w-full max-w-md overflow-y-auto rounded-t-3xl p-6 sm:rounded-3xl sm:p-7 pb-safe"
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-orange-400/70 to-transparent" />

        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="font-display text-xs font-bold tracking-[0.22em] text-orange-400">
              COMPOSIO FF
            </p>
            <h2
              id="composio-auth-modal-title"
              className="mt-1 font-display text-3xl font-extrabold leading-none tracking-wide text-white"
            >
              {headerTitle}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex min-h-[44px] min-w-[44px] -mr-2 -mt-2 shrink-0 items-center justify-center rounded-xl text-zinc-400 transition-colors hover:bg-white/[0.08] hover:text-white"
            aria-label="Cerrar ventana"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <AnimatePresence mode="wait">
          {!isInviteAuthorized && (
            <motion.form
              key="invite-step"
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 12 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onSubmit={handleVerifyInvite}
              className="mt-5 space-y-4"
            >
              <p className="text-sm leading-relaxed text-zinc-300">
                Introducí tu código de invitación para acceder a la pantalla de ingreso.
              </p>

              <label className="block space-y-1.5">
                <span className="flex items-center gap-1.5 text-xs font-semibold text-zinc-300">
                  <KeyRound className="h-3.5 w-3.5 text-orange-400" />
                  Código de invitación
                </span>
                <input
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  value={inviteCode}
                  onChange={(e) => {
                    setInviteCode(e.target.value);
                    if (inviteError) setInviteError(null);
                  }}
                  placeholder="Ingresá tu código de invitación"
                  className="h-12 w-full rounded-xl border border-white/[0.14] bg-black/60 px-4 font-mono-num text-base tracking-[0.18em] text-white placeholder:font-sans placeholder:tracking-normal placeholder:text-zinc-500 focus:border-orange-500/80 focus:outline-none"
                />
              </label>

              {inviteError && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-red-500/35 bg-red-500/[0.12] px-3.5 py-3 text-xs font-medium text-red-200"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                  <span>{inviteError}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isVerifyingCode}
                className="flex min-h-[50px] w-full items-center justify-center rounded-2xl bg-gradient-to-r from-orange-500 via-orange-500 to-amber-500 px-5 text-sm font-extrabold tracking-wider text-zinc-950 shadow-[0_14px_30px_-8px_rgba(249,115,22,0.52)] transition-all hover:brightness-105 active:scale-[0.99] disabled:opacity-60"
              >
                {isVerifyingCode ? 'VERIFICANDO...' : 'VERIFICAR CÓDIGO'}
              </button>

              <button
                type="button"
                onClick={onClose}
                className="flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl border border-white/[0.1] bg-white/[0.03] px-4 text-xs font-semibold text-zinc-300 transition-colors hover:bg-white/[0.07] hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Volver</span>
              </button>
            </motion.form>
          )}

          {isInviteAuthorized && screen === 'login' && (
            <motion.div
              key="login-view"
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 12 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 space-y-4"
            >
              <form onSubmit={handleLoginSubmit} noValidate className="space-y-3.5">
                <label className="block space-y-1.5">
                  <span className="flex items-center gap-1.5 text-xs font-semibold text-zinc-300">
                    <Mail className="h-3.5 w-3.5 text-orange-400" />
                    Correo electrónico
                  </span>
                  <input
                    type="email"
                    autoComplete="off"
                    value={loginEmail}
                    onChange={(e) => {
                      setLoginEmail(e.target.value);
                      if (loginError) setLoginError(null);
                    }}
                    placeholder="tu@correo.com"
                    className="h-12 w-full rounded-xl border border-white/[0.14] bg-black/60 px-4 text-sm text-white placeholder:text-zinc-500 focus:border-orange-500/80 focus:outline-none"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="flex items-center gap-1.5 text-xs font-semibold text-zinc-300">
                    <Lock className="h-3.5 w-3.5 text-orange-400" />
                    Contraseña
                  </span>
                  <input
                    type="password"
                    autoComplete="off"
                    value={loginPassword}
                    onChange={(e) => {
                      setLoginPassword(e.target.value);
                      if (loginError) setLoginError(null);
                    }}
                    placeholder="••••••••"
                    className="h-12 w-full rounded-xl border border-white/[0.14] bg-black/60 px-4 text-sm text-white placeholder:text-zinc-500 focus:border-orange-500/80 focus:outline-none"
                  />
                </label>

                {loginError && (
                  <div
                    role="alert"
                    className="flex items-center gap-2.5 rounded-xl border border-red-500/35 bg-red-500/[0.12] px-3.5 py-3 text-xs font-semibold text-red-200"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0 text-red-400" />
                    <span>{loginError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="flex min-h-[50px] w-full items-center justify-center rounded-2xl bg-gradient-to-r from-orange-500 via-orange-500 to-amber-500 px-5 text-sm font-extrabold tracking-wider text-zinc-950 shadow-[0_14px_30px_-8px_rgba(249,115,22,0.52)] transition-all hover:brightness-105 active:scale-[0.99]"
                >
                  INGRESAR
                </button>
              </form>

              <div className="relative flex items-center py-0.5" aria-hidden="true">
                <div className="h-px flex-1 bg-white/[0.1]" />
                <span className="px-3 text-[11px] font-semibold uppercase tracking-widest text-zinc-500">
                  o
                </span>
                <div className="h-px flex-1 bg-white/[0.1]" />
              </div>

              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() => switchScreen('register')}
                  className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-amber-400/35 bg-amber-500/[0.1] px-4 text-xs font-extrabold tracking-wider text-amber-200 transition-colors hover:border-amber-400/60 hover:bg-amber-500/[0.18]"
                >
                  <UserPlus className="h-4 w-4 text-amber-300" />
                  <span>CREAR CUENTA</span>
                </button>

                <button
                  type="button"
                  disabled={isLoading}
                  onClick={() => void handleProviderOAuth('gmail')}
                  className="flex min-h-[48px] w-full items-center justify-center gap-3 rounded-xl border border-[#DADCE0] bg-white px-4 text-[13px] font-bold tracking-wide text-[#1F1F1F] shadow-sm transition-colors hover:bg-[#F8F9FA] active:scale-[0.99] disabled:opacity-60"
                >
                  <GmailSvg className="h-5 w-5 shrink-0" />
                  <span>
                    {isLoading && activeProvider === 'gmail'
                      ? 'CONECTANDO CON GMAIL...'
                      : 'INICIAR CON GMAIL'}
                  </span>
                </button>

                <button
                  type="button"
                  disabled={isLoading}
                  onClick={() => void handleProviderOAuth('outlook')}
                  className="flex min-h-[48px] w-full items-center justify-center gap-3 rounded-xl border border-[#28A8EA]/35 bg-[#0078D4] px-4 text-[13px] font-bold tracking-wide text-white shadow-sm transition-colors hover:bg-[#106EBE] active:scale-[0.99] disabled:opacity-60"
                >
                  <OutlookSvg className="h-5 w-5 shrink-0" />
                  <span>
                    {isLoading && activeProvider === 'outlook'
                      ? 'CONECTANDO CON OUTLOOK...'
                      : 'INICIAR CON OUTLOOK'}
                  </span>
                </button>
              </div>

              {contextHint && (
                <div
                  role="status"
                  className="rounded-xl border border-sky-400/25 bg-sky-500/[0.08] px-3.5 py-2.5 text-center text-xs leading-relaxed text-sky-200"
                >
                  {contextHint}
                </div>
              )}

              <div className="flex flex-col items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => switchScreen('recover')}
                  className="py-1 text-[11px] font-bold tracking-[0.14em] text-amber-300/90 transition-colors hover:text-amber-200"
                >
                  ¿OLVIDASTE TU CONTRASEÑA?
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  className="flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-xl border border-white/[0.1] bg-white/[0.03] px-4 text-xs font-semibold text-zinc-300 transition-colors hover:bg-white/[0.07] hover:text-white"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Volver</span>
                </button>
              </div>
            </motion.div>
          )}

          {isInviteAuthorized && screen === 'register' && (
            <motion.form
              key="register-view"
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -14 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onSubmit={handleRegisterSubmit}
              noValidate
              className="mt-5 space-y-3.5"
            >
              <label className="block space-y-1.5">
                <span className="flex items-center gap-1.5 text-xs font-semibold text-zinc-300">
                  <User className="h-3.5 w-3.5 text-orange-400" />
                  Nombre de usuario
                </span>
                <input
                  type="text"
                  autoComplete="off"
                  value={regUsername}
                  onChange={(e) => {
                    setRegUsername(e.target.value);
                    if (regError) setRegError(null);
                  }}
                  placeholder="Tu nombre de jugador"
                  className="h-11 w-full rounded-xl border border-white/[0.14] bg-black/60 px-3.5 text-sm text-white placeholder:text-zinc-500 focus:border-orange-500/80 focus:outline-none"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="flex items-center gap-1.5 text-xs font-semibold text-zinc-300">
                  <Mail className="h-3.5 w-3.5 text-orange-400" />
                  Correo electrónico
                </span>
                <input
                  type="email"
                  autoComplete="off"
                  value={regEmail}
                  onChange={(e) => {
                    setRegEmail(e.target.value);
                    if (regError) setRegError(null);
                  }}
                  placeholder="tu@correo.com"
                  className="h-11 w-full rounded-xl border border-white/[0.14] bg-black/60 px-3.5 text-sm text-white placeholder:text-zinc-500 focus:border-orange-500/80 focus:outline-none"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="flex items-center gap-1.5 text-xs font-semibold text-zinc-300">
                  <Lock className="h-3.5 w-3.5 text-orange-400" />
                  Contraseña
                </span>
                <input
                  type="password"
                  autoComplete="off"
                  value={regPassword}
                  onChange={(e) => {
                    setRegPassword(e.target.value);
                    if (regError) setRegError(null);
                  }}
                  placeholder="••••••••"
                  className="h-11 w-full rounded-xl border border-white/[0.14] bg-black/60 px-3.5 text-sm text-white placeholder:text-zinc-500 focus:border-orange-500/80 focus:outline-none"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="flex items-center gap-1.5 text-xs font-semibold text-zinc-300">
                  <Lock className="h-3.5 w-3.5 text-orange-400" />
                  Repetir contraseña
                </span>
                <input
                  type="password"
                  autoComplete="off"
                  value={regConfirmPassword}
                  onChange={(e) => {
                    setRegConfirmPassword(e.target.value);
                    if (regError) setRegError(null);
                  }}
                  placeholder="••••••••"
                  className="h-11 w-full rounded-xl border border-white/[0.14] bg-black/60 px-3.5 text-sm text-white placeholder:text-zinc-500 focus:border-orange-500/80 focus:outline-none"
                />
              </label>

              {regError && (
                <div
                  role="alert"
                  className="flex items-center gap-2.5 rounded-xl border border-red-500/35 bg-red-500/[0.12] px-3.5 py-3 text-xs font-semibold text-red-200"
                >
                  <AlertCircle className="h-4 w-4 shrink-0 text-red-400" />
                  <span>{regError}</span>
                </div>
              )}

              <button
                type="submit"
                className="flex min-h-[50px] w-full items-center justify-center rounded-2xl bg-gradient-to-r from-orange-500 via-orange-500 to-amber-500 px-5 text-sm font-extrabold tracking-wider text-zinc-950 shadow-[0_14px_30px_-8px_rgba(249,115,22,0.52)] transition-all hover:brightness-105 active:scale-[0.99]"
              >
                REGISTRARME
              </button>

              <button
                type="button"
                onClick={() => switchScreen('login')}
                className="flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl border border-white/[0.1] bg-white/[0.03] px-4 text-xs font-semibold text-zinc-300 transition-colors hover:bg-white/[0.07] hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Volver</span>
              </button>
            </motion.form>
          )}

          {isInviteAuthorized && screen === 'recover' && (
            <motion.form
              key="recover-view"
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -14 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onSubmit={handleRecoverSubmit}
              noValidate
              className="mt-5 space-y-4"
            >
              <label className="block space-y-1.5">
                <span className="flex items-center gap-1.5 text-xs font-semibold text-zinc-300">
                  <Mail className="h-3.5 w-3.5 text-orange-400" />
                  Correo electrónico
                </span>
                <input
                  type="email"
                  autoComplete="off"
                  value={recoverEmail}
                  onChange={(e) => {
                    setRecoverEmail(e.target.value);
                    if (recoverError) setRecoverError(null);
                    if (recoverMessage) setRecoverMessage(null);
                  }}
                  placeholder="tu@correo.com"
                  className="h-12 w-full rounded-xl border border-white/[0.14] bg-black/60 px-4 text-sm text-white placeholder:text-zinc-500 focus:border-orange-500/80 focus:outline-none"
                />
              </label>

              {recoverError && (
                <div
                  role="alert"
                  className="flex items-center gap-2.5 rounded-xl border border-red-500/35 bg-red-500/[0.12] px-3.5 py-3 text-xs font-semibold text-red-200"
                >
                  <AlertCircle className="h-4 w-4 shrink-0 text-red-400" />
                  <span>{recoverError}</span>
                </div>
              )}

              {recoverMessage && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-xl border border-emerald-500/35 bg-emerald-500/[0.12] px-3.5 py-3 text-xs font-medium leading-relaxed text-emerald-200"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{recoverMessage}</span>
                </div>
              )}

              <button
                type="submit"
                className="flex min-h-[50px] w-full items-center justify-center rounded-2xl bg-gradient-to-r from-orange-500 via-orange-500 to-amber-500 px-5 text-sm font-extrabold tracking-wider text-zinc-950 shadow-[0_14px_30px_-8px_rgba(249,115,22,0.52)] transition-all hover:brightness-105 active:scale-[0.99]"
              >
                CONTINUAR
              </button>

              <button
                type="button"
                onClick={() => switchScreen('login')}
                className="flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl border border-white/[0.1] bg-white/[0.03] px-4 text-xs font-semibold text-zinc-300 transition-colors hover:bg-white/[0.07] hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Volver</span>
              </button>
            </motion.form>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}