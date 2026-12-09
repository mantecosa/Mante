import { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Crown,
  Globe,
  KeyRound,
  Plus,
  Search,
  Shield,
  Users,
  X,
} from 'lucide-react';
import { motion } from 'motion/react';
import { LATAM_COUNTRIES, normalizeTeamCode } from '../data/demoData';
import { buildSquadShareMessage, lookupSquadByTeamCode } from '../services/arenaService';
import type { UpcomingTournament, UserSquad } from '../types/domain';
import { DiamondSvg, DiscordSvg, WhatsAppSvg } from './BrandIcons';

interface SquadEnrollModalProps {
  isOpen: boolean;
  tournament: UpcomingTournament | null;
  allSquads: UserSquad[];
  userAlreadyInSquad: boolean;
  onClose: () => void;
  onCreateSquad: (payload: { name: string; country: string; teamCode: string }) => UserSquad | null;
  onJoinSquadById: (payload: { squadId: string; country: string }) => void;
  onGoToSquadPanel: () => void;
}

type ModalStep = 'choose' | 'join' | 'create' | 'created';

export function SquadEnrollModal({
  isOpen,
  tournament,
  allSquads,
  userAlreadyInSquad,
  onClose,
  onCreateSquad,
  onJoinSquadById,
  onGoToSquadPanel,
}: SquadEnrollModalProps) {
  const [step, setStep] = useState<ModalStep>('choose');

  // Opción A: Ya tengo un código de equipo
  const [codeInput, setCodeInput] = useState('');
  const [isCheckingCode, setIsCheckingCode] = useState(false);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [verifiedSquad, setVerifiedSquad] = useState<UserSquad | null>(null);
  const [joinCountry, setJoinCountry] = useState<string>('Argentina');

  // Opción B: Crear mi escuadra
  const [squadName, setSquadName] = useState('');
  const [squadCountry, setSquadCountry] = useState<string>('Argentina');
  const [customTeamCode, setCustomTeamCode] = useState('');
  const [createError, setCreateError] = useState<string | null>(null);
  const [createdSquad, setCreatedSquad] = useState<UserSquad | null>(null);

  // Feedback de copia / compartir
  const [shareFeedback, setShareFeedback] = useState<'code' | 'discord' | null>(null);

  if (!isOpen || !tournament) return null;

  const resetAndClose = () => {
    setStep('choose');
    setCodeInput('');
    setLookupError(null);
    setVerifiedSquad(null);
    setSquadName('');
    setCustomTeamCode('');
    setCreateError(null);
    setCreatedSquad(null);
    setShareFeedback(null);
    onClose();
  };

  const handleVerifyCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setLookupError(null);
    setVerifiedSquad(null);
    setIsCheckingCode(true);
    try {
      const result = await lookupSquadByTeamCode(codeInput, allSquads, tournament.id);
      if (!result.found || !result.squad) {
        setLookupError(
          result.error ?? 'Código de equipo incorrecto. Verificalo con el líder de la escuadra.'
        );
        return;
      }
      setVerifiedSquad(result.squad);
    } finally {
      setIsCheckingCode(false);
    }
  };

  const handleConfirmJoin = () => {
    if (!verifiedSquad) return;
    if (userAlreadyInSquad) {
      setLookupError('Ya pertenecés a una escuadra en este torneo.');
      return;
    }
    if (verifiedSquad.members.length >= verifiedSquad.maxMembers) {
      setLookupError('Esta escuadra ya tiene los 4 integrantes completos.');
      return;
    }
    onJoinSquadById({ squadId: verifiedSquad.id, country: joinCountry });
    resetAndClose();
    onGoToSquadPanel();
  };

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (userAlreadyInSquad) {
      setCreateError('Ya pertenecés a una escuadra en este torneo.');
      return;
    }

    const cleanedName = squadName.trim();
    const cleanedCode = normalizeTeamCode(customTeamCode);

    if (cleanedName.length < 2) {
      setCreateError('Ingresá un nombre de escuadra de al menos 2 caracteres.');
      return;
    }
    if (
      allSquads.some(
        (s) =>
          s.tournamentId === tournament.id &&
          s.name.toLowerCase() === cleanedName.toLowerCase()
      )
    ) {
      setCreateError('Ya existe una escuadra registrada con ese nombre en este torneo.');
      return;
    }
    if (!/^[A-Z0-9_-]{4,12}$/.test(cleanedCode)) {
      setCreateError(
        'El código de equipo debe tener entre 4 y 12 caracteres (letras, números o guiones).'
      );
      return;
    }
    if (
      allSquads.some(
        (s) =>
          s.tournamentId === tournament.id &&
          normalizeTeamCode(s.teamCode) === cleanedCode
      )
    ) {
      setCreateError('Ese código de equipo ya está en uso en este torneo. Elegí otro único.');
      return;
    }

    setCreateError(null);
    const created = onCreateSquad({
      name: cleanedName,
      country: squadCountry,
      teamCode: cleanedCode,
    });
    if (created) {
      setCreatedSquad(created);
      setStep('created');
    }
  };

  const handleCopyCode = (code: string) => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setShareFeedback('code');
    setTimeout(() => setShareFeedback(null), 2200);
  };

  const handleShareDiscord = (squad: UserSquad) => {
    const message = buildSquadShareMessage(squad.name, squad.country, squad.teamCode);
    navigator.clipboard?.writeText(message).catch(() => {});
    setShareFeedback('discord');
    setTimeout(() => setShareFeedback(null), 2400);
  };

  const verifiedLeader = verifiedSquad
    ? verifiedSquad.members.find((m) => m.role === 'captain') ?? verifiedSquad.members[0]
    : null;
  const verifiedOpenSlots = verifiedSquad
    ? verifiedSquad.maxMembers - verifiedSquad.members.length
    : 0;
  const verifiedIsFull = verifiedSquad ? verifiedOpenSlots <= 0 : false;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/82 p-0 backdrop-blur-md sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="squad-enroll-modal-title"
    >
      <button
        type="button"
        aria-label="Cerrar ventana"
        onClick={resetAndClose}
        className="absolute inset-0"
      />

      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className="glass-panel relative z-10 max-h-[92svh] w-full max-w-lg overflow-y-auto rounded-t-3xl p-6 sm:rounded-3xl sm:p-7"
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/55 to-transparent" />

        {/* Encabezado */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-display text-xs font-bold tracking-[0.22em] text-orange-400">
              INSCRIPCIÓN ESCUADRAS · {tournament.displayDate.toUpperCase()}
            </p>
            <h2
              id="squad-enroll-modal-title"
              className="mt-1 font-display text-3xl font-extrabold tracking-wide text-white"
            >
              {step === 'choose' && 'ELEGÍ CÓMO INSCRIBIRTE'}
              {step === 'join' && 'YA TENGO UN CÓDIGO DE EQUIPO'}
              {step === 'create' && 'CREAR MI ESCUADRA'}
              {step === 'created' && '¡ESCUADRA CREADA!'}
            </h2>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            className="flex min-h-[44px] min-w-[44px] -mr-2 -mt-2 items-center justify-center rounded-xl text-zinc-400 hover:bg-white/[0.08] hover:text-white"
            aria-label="Cerrar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Premio */}
        <div className="mt-4 flex items-center justify-between rounded-2xl border border-sky-400/20 bg-black/40 px-4 py-3">
          <span className="text-xs text-zinc-400">Premio oficial · 4 jugadores</span>
          <span className="inline-flex items-center gap-2 bg-gradient-to-r from-sky-100 via-cyan-300 to-sky-400 bg-clip-text font-display text-2xl font-extrabold text-transparent">
            <DiamondSvg className="h-5 w-5" />
            {tournament.prizeLabel}
          </span>
        </div>

        {/* PASO INICIAL: DOS ALTERNATIVAS */}
        {step === 'choose' && (
          <div className="mt-6 space-y-3.5">
            <button
              type="button"
              onClick={() => {
                setLookupError(null);
                setVerifiedSquad(null);
                setStep('join');
              }}
              className="group flex w-full items-start gap-4 rounded-2xl border border-white/[0.14] bg-white/[0.04] p-5 text-left transition-all hover:border-sky-400/55 hover:bg-sky-500/[0.08]"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sky-500/15 text-sky-400">
                <KeyRound className="h-6 w-6" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-display text-xs font-bold tracking-[0.2em] text-sky-400">
                  OPCIÓN A
                </p>
                <p className="mt-0.5 font-display text-xl font-extrabold tracking-wide text-white">
                  YA TENGO UN CÓDIGO DE EQUIPO.
                </p>
                <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                  Introducí el código que te compartió el líder de una escuadra para ver los datos del equipo y confirmar tu incorporación.
                </p>
              </div>
              <ArrowRight className="mt-1 h-5 w-5 shrink-0 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:text-sky-400" />
            </button>

            <button
              type="button"
              onClick={() => {
                setCreateError(null);
                setStep('create');
              }}
              className="group flex w-full items-start gap-4 rounded-2xl border border-white/[0.14] bg-white/[0.04] p-5 text-left transition-all hover:border-orange-500/55 hover:bg-orange-500/[0.08]"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-orange-500/15 text-orange-400">
                <Crown className="h-6 w-6" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-display text-xs font-bold tracking-[0.2em] text-orange-400">
                  OPCIÓN B
                </p>
                <p className="mt-0.5 font-display text-xl font-extrabold tracking-wide text-white">
                  NO TENGO UN CÓDIGO. QUIERO CREAR MI ESCUADRA.
                </p>
                <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                  Creá tu escuadra con un código único, convertite en líder y capitán, y compartilo con tus 3 compañeros.
                </p>
              </div>
              <ArrowRight className="mt-1 h-5 w-5 shrink-0 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:text-orange-400" />
            </button>
          </div>
        )}

        {/* OPCIÓN A: VERIFICAR CÓDIGO DE EQUIPO */}
        {step === 'join' && (
          <div className="mt-5 space-y-4">
            <button
              type="button"
              onClick={() => {
                setStep('choose');
                setLookupError(null);
                setVerifiedSquad(null);
              }}
              className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-zinc-400 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Cambiar de opción</span>
            </button>

            <form onSubmit={handleVerifyCode} className="space-y-3">
              <label className="block space-y-1.5">
                <span className="flex items-center gap-1.5 text-xs font-semibold text-zinc-300">
                  <KeyRound className="h-3.5 w-3.5 text-sky-400" />
                  Código de equipo
                </span>
                <div className="flex gap-2">
                  <input
                    type="text"
                    autoComplete="off"
                    value={codeInput}
                    onChange={(e) => {
                      setCodeInput(e.target.value.toUpperCase());
                      if (lookupError) setLookupError(null);
                    }}
                    placeholder="Ej. FURIA26"
                    className="h-12 flex-1 rounded-xl border border-white/[0.15] bg-black/55 px-4 font-mono-num text-sm font-bold tracking-widest text-white placeholder:font-sans placeholder:font-normal placeholder:tracking-normal placeholder:text-zinc-500 focus:border-sky-400/75 focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={isCheckingCode}
                    className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl bg-sky-500 px-4 text-xs font-extrabold tracking-wide text-zinc-950 transition-colors hover:bg-sky-400 disabled:opacity-60 whitespace-nowrap"
                  >
                    <Search className="h-4 w-4" />
                    <span>{isCheckingCode ? 'Buscando...' : 'Verificar'}</span>
                  </button>
                </div>
              </label>

              <p className="text-[11px] text-zinc-400">
                Códigos demo: <code className="font-mono text-sky-300">FURIA26</code> (con espacios disponibles) ·{' '}
                <code className="font-mono text-zinc-300">MK7PERU</code> (completa 4/4).
              </p>
            </form>

            {lookupError && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-xl border border-red-500/30 bg-red-500/[0.1] px-3.5 py-3 text-xs font-medium text-red-200"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                <span>{lookupError}</span>
              </div>
            )}

            {/* Resultado de escuadra encontrada */}
            {verifiedSquad && (
              <div className="space-y-4 rounded-2xl border border-white/[0.14] bg-black/50 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-bold tracking-wider text-sky-400">
                      ESCUADRA ENCONTRADA
                    </p>
                    <h3 className="mt-0.5 font-display text-2xl font-extrabold text-white">
                      {verifiedSquad.name}
                    </h3>
                  </div>
                  <span className="font-mono-num text-xs font-bold tracking-wider text-orange-400">
                    {verifiedSquad.teamCode}
                  </span>
                </div>

                <dl className="grid grid-cols-3 gap-3 border-y border-white/[0.08] py-3 text-xs">
                  <div>
                    <dt className="text-zinc-500">País</dt>
                    <dd className="mt-0.5 font-semibold text-zinc-100">{verifiedSquad.country}</dd>
                  </div>
                  <div>
                    <dt className="text-zinc-500">Líder</dt>
                    <dd className="mt-0.5 truncate font-semibold text-zinc-100">
                      {verifiedLeader?.name ?? 'Capitán'}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-zinc-500">Disponibles</dt>
                    <dd
                      className={`mt-0.5 font-mono-num font-bold ${
                        verifiedIsFull ? 'text-red-400' : 'text-emerald-400'
                      }`}
                    >
                      {verifiedOpenSlots} de {verifiedSquad.maxMembers}
                    </dd>
                  </div>
                </dl>

                {verifiedIsFull ? (
                  <div className="flex items-start gap-2 rounded-xl border border-red-500/30 bg-red-500/[0.1] p-3 text-xs font-medium text-red-200">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                    <span>
                      Esta escuadra ya tiene los 4 integrantes completos. No se permiten nuevas incorporaciones.
                    </span>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <label className="block space-y-1.5">
                      <span className="flex items-center gap-1.5 text-xs font-semibold text-zinc-300">
                        <Globe className="h-3.5 w-3.5 text-sky-400" />
                        Tu país
                      </span>
                      <select
                        value={joinCountry}
                        onChange={(e) => setJoinCountry(e.target.value)}
                        className="h-11 w-full rounded-xl border border-white/[0.14] bg-[#0B0D13] px-3.5 text-sm text-white focus:border-sky-400/70 focus:outline-none"
                      >
                        {LATAM_COUNTRIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </label>

                    <button
                      type="button"
                      onClick={handleConfirmJoin}
                      className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-2xl bg-orange-500 px-5 text-sm font-extrabold tracking-wide text-zinc-950 transition-colors hover:bg-orange-400"
                    >
                      <Users className="h-4 w-4" />
                      <span>Confirmar incorporación</span>
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* OPCIÓN B: CREAR MI ESCUADRA */}
        {step === 'create' && (
          <form onSubmit={handleCreateSubmit} className="mt-5 space-y-4">
            <button
              type="button"
              onClick={() => {
                setStep('choose');
                setCreateError(null);
              }}
              className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-zinc-400 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Cambiar de opción</span>
            </button>

            <p className="text-xs leading-relaxed text-zinc-300">
              Al crear la escuadra serás automáticamente su <strong className="text-white">líder y capitán</strong> (integrante 1 de 4) y obtendrás tu código para compartir con los otros 3 jugadores.
            </p>

            <label className="block space-y-1.5">
              <span className="flex items-center gap-1.5 text-xs font-semibold text-zinc-300">
                <Shield className="h-3.5 w-3.5 text-orange-400" />
                Nombre de la escuadra
              </span>
              <input
                type="text"
                maxLength={28}
                value={squadName}
                onChange={(e) => setSquadName(e.target.value)}
                placeholder="Ej. Vortex LATAM"
                className="h-12 w-full rounded-xl border border-white/[0.15] bg-black/55 px-4 text-sm text-white placeholder:text-zinc-500 focus:border-orange-500/75 focus:outline-none"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="flex items-center gap-1.5 text-xs font-semibold text-zinc-300">
                <Globe className="h-3.5 w-3.5 text-orange-400" />
                País
              </span>
              <select
                value={squadCountry}
                onChange={(e) => setSquadCountry(e.target.value)}
                className="h-12 w-full rounded-xl border border-white/[0.15] bg-[#0B0D13] px-4 text-sm text-white focus:border-orange-500/75 focus:outline-none"
              >
                {LATAM_COUNTRIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>

            <label className="block space-y-1.5">
              <span className="flex items-center gap-1.5 text-xs font-semibold text-zinc-300">
                <KeyRound className="h-3.5 w-3.5 text-sky-400" />
                Código de equipo personalizado
              </span>
              <input
                type="text"
                maxLength={12}
                value={customTeamCode}
                onChange={(e) => setCustomTeamCode(e.target.value.toUpperCase())}
                placeholder="Ej. VORTEX26"
                className="h-12 w-full rounded-xl border border-white/[0.15] bg-black/55 px-4 font-mono-num text-sm font-bold tracking-widest text-white placeholder:font-sans placeholder:font-normal placeholder:tracking-normal placeholder:text-zinc-500 focus:border-sky-400/75 focus:outline-none"
              />
              <span className="block text-[11px] text-zinc-500">
                Entre 4 y 12 caracteres (único dentro del torneo).
              </span>
            </label>

            {createError && (
              <p className="text-xs font-medium text-red-400" role="alert">
                {createError}
              </p>
            )}

            <button
              type="submit"
              className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-orange-500 px-6 text-sm font-extrabold tracking-wide text-zinc-950 transition-colors hover:bg-orange-400"
            >
              <Plus className="h-4 w-4" />
              <span>Crear escuadra y generar código</span>
            </button>
          </form>
        )}

        {/* CONFIRMACIÓN DE ESCUADRA CREADA CON CÓDIGO Y BOTONES DE COMPARTIR */}
        {step === 'created' && createdSquad && (
          <div className="mt-6 space-y-5">
            <div className="flex items-center gap-3 rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.1] p-4">
              <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-400" />
              <div>
                <p className="text-xs font-bold tracking-wider text-emerald-400">
                  SOS EL LÍDER Y CAPITÁN (1/4)
                </p>
                <p className="text-sm font-bold text-white">
                  {createdSquad.name} · {createdSquad.country}
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-sky-400/30 bg-black/55 p-5 text-center">
              <p className="text-xs font-semibold tracking-wider text-zinc-400">
                CÓDIGO DE EQUIPO
              </p>
              <p className="mt-2 font-mono-num text-4xl font-extrabold tracking-[0.2em] text-sky-300">
                {createdSquad.teamCode}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-zinc-300">
                Compartí este código con los otros <strong className="text-white">3 jugadores</strong> para que puedan incorporarse a tu escuadra en COMPOSIO FF.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              <button
                type="button"
                onClick={() => handleCopyCode(createdSquad.teamCode)}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-white/[0.15] bg-white/[0.06] px-3 text-xs font-bold text-white hover:bg-white/[0.12] whitespace-nowrap"
              >
                {shareFeedback === 'code' ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-400" />
                    <span>Copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>Copiar código</span>
                  </>
                )}
              </button>

              <a
                href={`https://wa.me/?text=${encodeURIComponent(
                  buildSquadShareMessage(
                    createdSquad.name,
                    createdSquad.country,
                    createdSquad.teamCode
                  )
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#25D366] px-3 text-xs font-extrabold text-zinc-950 hover:bg-[#22C35E] whitespace-nowrap"
              >
                <WhatsAppSvg className="h-4 w-4 shrink-0" />
                <span>WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => handleShareDiscord(createdSquad)}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#5865F2] px-3 text-xs font-extrabold text-white hover:bg-[#4E5BE5] whitespace-nowrap"
              >
                <DiscordSvg className="h-4 w-4 shrink-0" />
                <span>{shareFeedback === 'discord' ? 'Copiado' : 'Discord'}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                resetAndClose();
                onGoToSquadPanel();
              }}
              className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-2xl bg-orange-500 px-5 text-sm font-extrabold tracking-wide text-zinc-950 hover:bg-orange-400"
            >
              <span>Ir al panel de mi escuadra</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}
