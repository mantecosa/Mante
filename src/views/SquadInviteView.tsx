import { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  Crown,
  Globe,
  Info,
  KeyRound,
  LogOut,
  Plus,
  Search,
  Shield,
  UserPlus,
  Users,
} from 'lucide-react';
import { DiamondSvg, DiscordSvg, WhatsAppSvg } from '../components/BrandIcons';
import { PlayerAvatar } from '../components/MediaBanner';
import { LATAM_COUNTRIES, normalizeTeamCode } from '../data/demoData';
import { buildSquadShareMessage, lookupSquadByTeamCode } from '../services/arenaService';
import type { AppRouteView, AuthUser, UserSquad } from '../types/domain';

interface SquadInviteViewProps {
  user: AuthUser | null;
  squadTournamentId: string;
  userSquad: UserSquad | null;
  allSquads: UserSquad[];
  onOpenAuth: () => void;
  onNavigate: (view: AppRouteView) => void;
  onCreateSquad: (payload: { name: string; country: string; teamCode: string }) => UserSquad | null;
  onJoinExistingSquad: (payload: { squadId: string; country: string }) => void;
  onDissolveOrLeaveSquad: () => void;
  onSimulateTeammateJoin: () => void;
  onRemoveDemoTeammate: (playerId: string) => void;
}

const SLOT_LABELS = ['Capitán', 'Jugador 2', 'Jugador 3', 'Jugador 4'] as const;

export function SquadInviteView({
  user,
  squadTournamentId,
  userSquad,
  allSquads,
  onOpenAuth,
  onNavigate,
  onCreateSquad,
  onJoinExistingSquad,
  onDissolveOrLeaveSquad,
  onSimulateTeammateJoin,
  onRemoveDemoTeammate,
}: SquadInviteViewProps) {
  const [entryMode, setEntryMode] = useState<'join' | 'create'>('join');

  // Opción A: Ya tengo un código de equipo
  const [joinCodeInput, setJoinCodeInput] = useState('');
  const [isVerifyingCode, setIsVerifyingCode] = useState(false);
  const [verifiedSquad, setVerifiedSquad] = useState<UserSquad | null>(null);
  const [joinCountry, setJoinCountry] = useState<string>('Argentina');
  const [joinError, setJoinError] = useState<string | null>(null);

  // Opción B: Crear escuadra (Líder y Capitán)
  const [createName, setCreateName] = useState('');
  const [createCountry, setCreateCountry] = useState<string>('Argentina');
  const [createTeamCode, setCreateTeamCode] = useState('');
  const [createError, setCreateError] = useState<string | null>(null);

  // Feedback botones compartir / copiar
  const [feedback, setFeedback] = useState<'code' | 'discord' | null>(null);

  if (!user) {
    return (
      <div className="mx-auto max-w-lg px-5 py-24 sm:px-8">
        <div className="glass-panel rounded-3xl p-8 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-500/15 text-sky-400">
            <Users className="h-7 w-7" />
          </div>
          <h1 className="mt-5 font-display text-4xl font-extrabold tracking-wide text-white">
            PANEL DE ESCUADRA
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-zinc-300">
            Iniciá sesión con Google para crear tu escuadra con un código propio o incorporarte a un equipo existente con su código de equipo.
          </p>
          <button
            type="button"
            onClick={onOpenAuth}
            className="mt-6 min-h-[52px] w-full rounded-2xl bg-orange-500 px-6 text-sm font-extrabold tracking-wider text-zinc-950 transition-colors hover:bg-orange-400"
          >
            INGRESAR
          </button>
        </div>
      </div>
    );
  }

  const handleVerifyTeamCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setJoinError(null);
    setVerifiedSquad(null);
    setIsVerifyingCode(true);
    try {
      const result = await lookupSquadByTeamCode(joinCodeInput, allSquads, squadTournamentId);
      if (!result.found || !result.squad) {
        setJoinError(result.error ?? 'Código de equipo incorrecto.');
        return;
      }
      setVerifiedSquad(result.squad);
    } finally {
      setIsVerifyingCode(false);
    }
  };

  const handleConfirmJoin = () => {
    if (!verifiedSquad) return;
    if (verifiedSquad.members.length >= verifiedSquad.maxMembers) {
      setJoinError('Esta escuadra ya tiene los 4 integrantes completos.');
      return;
    }
    setJoinError(null);
    onJoinExistingSquad({
      squadId: verifiedSquad.id,
      country: joinCountry,
    });
    setVerifiedSquad(null);
    setJoinCodeInput('');
  };

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedName = createName.trim();
    const cleanedCode = normalizeTeamCode(createTeamCode);

    if (cleanedName.length < 2) {
      setCreateError('Ingresá un nombre de escuadra de al menos 2 caracteres.');
      return;
    }
    if (
      allSquads.some(
        (s) =>
          s.tournamentId === squadTournamentId &&
          s.name.toLowerCase() === cleanedName.toLowerCase()
      )
    ) {
      setCreateError('Ya existe una escuadra con ese nombre en este torneo.');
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
          s.tournamentId === squadTournamentId &&
          normalizeTeamCode(s.teamCode) === cleanedCode
      )
    ) {
      setCreateError('Ese código de equipo ya existe en este torneo. Elegí uno diferente.');
      return;
    }

    setCreateError(null);
    setCreateName('');
    setCreateTeamCode('');
    onCreateSquad({
      name: cleanedName,
      country: createCountry,
      teamCode: cleanedCode,
    });
  };

  // ESTADO A: Usuario sin escuadra -> Dos alternativas (Opción A: Código / Opción B: Crear escuadra)
  if (!userSquad) {
    const verifiedLeader = verifiedSquad
      ? verifiedSquad.members.find((m) => m.role === 'captain') ?? verifiedSquad.members[0]
      : null;
    const verifiedOpenSlots = verifiedSquad
      ? verifiedSquad.maxMembers - verifiedSquad.members.length
      : 0;
    const verifiedIsFull = verifiedSquad ? verifiedOpenSlots <= 0 : false;

    return (
      <div className="mx-auto max-w-3xl space-y-6 px-5 pb-20 pt-24 sm:px-8 md:pt-28">
        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigate('profile')}
            className="inline-flex min-h-[40px] items-center gap-2 text-xs font-semibold text-zinc-400 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Volver a mi perfil</span>
          </button>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300">
            <DiamondSvg className="h-4 w-4" />
            20.000 DIAMANTES · 15 DIC
          </span>
        </div>

        <section className="glass-panel rounded-3xl p-6 sm:p-8">
          <p className="font-display text-xs font-bold tracking-[0.24em] text-orange-400">
            INSCRIPCIÓN · TORNEO ESCUADRAS (4 JUGADORES)
          </p>
          <h1 className="mt-1 font-display text-4xl font-extrabold tracking-wide text-white">
            {entryMode === 'join'
              ? 'YA TENGO UN CÓDIGO DE EQUIPO'
              : 'QUIERO CREAR MI ESCUADRA'}
          </h1>

          {/* Selector de las dos alternativas */}
          <div className="mt-5 grid grid-cols-1 gap-2 rounded-2xl border border-white/[0.1] bg-black/45 p-1.5 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => {
                setEntryMode('join');
                setJoinError(null);
              }}
              className={`min-h-[46px] rounded-xl px-3 text-xs font-bold transition-colors sm:text-sm ${
                entryMode === 'join'
                  ? 'bg-sky-500 text-zinc-950'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Opción A · Ya tengo código
            </button>
            <button
              type="button"
              onClick={() => {
                setEntryMode('create');
                setCreateError(null);
              }}
              className={`min-h-[46px] rounded-xl px-3 text-xs font-bold transition-colors sm:text-sm ${
                entryMode === 'create'
                  ? 'bg-orange-500 text-zinc-950'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Opción B · Crear mi escuadra
            </button>
          </div>

          {entryMode === 'join' ? (
            <div className="mt-6 space-y-5">
              <p className="text-sm text-zinc-300">
                Introducí el código de equipo que te compartió el líder de la escuadra para consultar los datos del equipo y confirmar tu incorporación.
              </p>

              <form onSubmit={handleVerifyTeamCode} className="space-y-3">
                <label className="block space-y-1.5">
                  <span className="flex items-center gap-1.5 text-xs font-semibold text-zinc-300">
                    <KeyRound className="h-3.5 w-3.5 text-sky-400" />
                    Código de equipo
                  </span>
                  <div className="flex flex-col gap-2.5 sm:flex-row">
                    <input
                      type="text"
                      autoComplete="off"
                      value={joinCodeInput}
                      onChange={(e) => {
                        setJoinCodeInput(e.target.value.toUpperCase());
                        if (joinError) setJoinError(null);
                      }}
                      placeholder="Ej. FURIA26"
                      className="h-12 flex-1 rounded-xl border border-white/[0.14] bg-black/50 px-4 font-mono-num text-sm font-bold tracking-widest text-white placeholder:font-sans placeholder:font-normal placeholder:tracking-normal placeholder:text-zinc-500 focus:border-sky-400/70 focus:outline-none"
                    />
                    <button
                      type="submit"
                      disabled={isVerifyingCode}
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-sky-500 px-6 text-sm font-extrabold tracking-wide text-zinc-950 transition-colors hover:bg-sky-400 disabled:opacity-60 whitespace-nowrap"
                    >
                      <Search className="h-4 w-4" />
                      <span>{isVerifyingCode ? 'Verificando...' : 'Verificar código'}</span>
                    </button>
                  </div>
                </label>

                <div className="rounded-xl border border-white/[0.08] bg-black/40 px-3.5 py-2.5 text-xs text-zinc-400">
                  Demo disponible: ingresá <code className="font-mono text-sky-300">FURIA26</code> para unirte a <strong className="text-zinc-200">Furia Sur</strong> (2 espacios libres) o <code className="font-mono text-zinc-300">MK7PERU</code> para probar una escuadra completa (4/4).
                </div>
              </form>

              {joinError && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-red-500/30 bg-red-500/[0.1] px-3.5 py-3 text-xs font-medium text-red-200"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                  <span>{joinError}</span>
                </div>
              )}

              {verifiedSquad && (
                <div className="space-y-4 rounded-2xl border border-white/[0.14] bg-black/50 p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-bold tracking-wider text-sky-400">
                        ESCUADRA VERIFICADA
                      </p>
                      <h2 className="mt-0.5 font-display text-3xl font-extrabold text-white">
                        {verifiedSquad.name}
                      </h2>
                    </div>
                    <span className="font-mono-num text-sm font-bold tracking-widest text-orange-400">
                      {verifiedSquad.teamCode}
                    </span>
                  </div>

                  <dl className="grid grid-cols-1 gap-3 border-y border-white/[0.08] py-4 text-xs sm:grid-cols-3">
                    <div>
                      <dt className="text-zinc-500">País</dt>
                      <dd className="mt-0.5 font-semibold text-zinc-100">
                        {verifiedSquad.country}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-zinc-500">Nombre del líder</dt>
                      <dd className="mt-0.5 font-semibold text-zinc-100">
                        {verifiedLeader?.name ?? 'Capitán'}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-zinc-500">Espacios disponibles</dt>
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
                    <div className="flex items-start gap-2.5 rounded-xl border border-red-500/30 bg-red-500/[0.1] p-3.5 text-xs font-medium text-red-200">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                      <span>
                        Esta escuadra ya tiene cuatro integrantes. No se admiten nuevas incorporaciones.
                      </span>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
                      <label className="flex-1 space-y-1.5">
                        <span className="flex items-center gap-1.5 text-xs font-semibold text-zinc-300">
                          <Globe className="h-3.5 w-3.5 text-sky-400" />
                          Tu país
                        </span>
                        <select
                          value={joinCountry}
                          onChange={(e) => setJoinCountry(e.target.value)}
                          className="h-12 w-full rounded-xl border border-white/[0.14] bg-[#0B0D13] px-4 text-sm text-white focus:border-sky-400/70 focus:outline-none"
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
                        className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-orange-500 px-6 text-sm font-extrabold tracking-wide text-zinc-950 transition-colors hover:bg-orange-400 whitespace-nowrap"
                      >
                        <UserPlus className="h-4 w-4" />
                        <span>Confirmar incorporación</span>
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          ) : (
            <form onSubmit={handleCreateSubmit} className="mt-6 space-y-4">
              <p className="text-sm text-zinc-300">
                Al crear el equipo serás automáticamente su <strong className="text-white">líder y capitán</strong> (primer integrante). Compartí el código de equipo con los otros 3 jugadores.
              </p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="space-y-1.5">
                  <span className="flex items-center gap-1.5 text-xs font-semibold text-zinc-300">
                    <Shield className="h-3.5 w-3.5 text-orange-400" />
                    Nombre de la escuadra
                  </span>
                  <input
                    type="text"
                    maxLength={28}
                    value={createName}
                    onChange={(e) => setCreateName(e.target.value)}
                    placeholder="Ej. Vortex LATAM"
                    className="h-12 w-full rounded-xl border border-white/[0.14] bg-black/50 px-4 text-sm text-white placeholder:text-zinc-500 focus:border-orange-500/70 focus:outline-none"
                  />
                </label>

                <label className="space-y-1.5">
                  <span className="flex items-center gap-1.5 text-xs font-semibold text-zinc-300">
                    <Globe className="h-3.5 w-3.5 text-orange-400" />
                    País
                  </span>
                  <select
                    value={createCountry}
                    onChange={(e) => setCreateCountry(e.target.value)}
                    className="h-12 w-full rounded-xl border border-white/[0.14] bg-[#0B0D13] px-4 text-sm text-white focus:border-orange-500/70 focus:outline-none"
                  >
                    {LATAM_COUNTRIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="space-y-1.5 sm:col-span-2">
                  <span className="flex items-center gap-1.5 text-xs font-semibold text-zinc-300">
                    <KeyRound className="h-3.5 w-3.5 text-sky-400" />
                    Código de equipo personalizado
                  </span>
                  <input
                    type="text"
                    maxLength={12}
                    value={createTeamCode}
                    onChange={(e) => setCreateTeamCode(e.target.value.toUpperCase())}
                    placeholder="Ej. VORTEX26"
                    className="h-12 w-full rounded-xl border border-white/[0.14] bg-black/50 px-4 font-mono-num text-sm font-bold tracking-widest text-white placeholder:font-sans placeholder:font-normal placeholder:tracking-normal placeholder:text-zinc-500 focus:border-sky-400/70 focus:outline-none"
                  />
                  <span className="block text-[11px] text-zinc-500">
                    Código único dentro del torneo (4 a 12 caracteres alfanuméricos).
                  </span>
                </label>
              </div>

              {createError && (
                <p className="text-xs font-medium text-red-400" role="alert">
                  {createError}
                </p>
              )}

              <button
                type="submit"
                className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-orange-500 px-6 text-sm font-extrabold tracking-wide text-zinc-950 transition-colors hover:bg-orange-400 sm:w-auto"
              >
                <Plus className="h-4 w-4" />
                <span>Crear escuadra como líder y capitán</span>
              </button>
            </form>
          )}
        </section>
      </div>
    );
  }

  // ESTADO B: Usuario pertenece a una escuadra -> Panel de Escuadra completo
  const isCaptain = userSquad.captainId === user.id;
  const openSlots = userSquad.maxMembers - userSquad.members.length;
  const isComplete = openSlots === 0;
  const captainMember = userSquad.members.find((m) => m.role === 'captain') ?? userSquad.members[0];

  const shareMessage = buildSquadShareMessage(
    userSquad.name,
    userSquad.country,
    userSquad.teamCode
  );
  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(shareMessage)}`;

  const handleCopyCode = () => {
    navigator.clipboard?.writeText(userSquad.teamCode).catch(() => {});
    setFeedback('code');
    setTimeout(() => setFeedback(null), 2400);
  };

  const handleDiscordShare = () => {
    navigator.clipboard?.writeText(shareMessage).catch(() => {});
    setFeedback('discord');
    setTimeout(() => setFeedback(null), 2600);
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-5 pb-20 pt-24 sm:px-8 md:pt-28">
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => onNavigate('my-tournaments')}
          className="inline-flex min-h-[40px] items-center gap-2 text-xs font-semibold text-zinc-400 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Ir a Mis torneos</span>
        </button>

        <button
          type="button"
          onClick={onDissolveOrLeaveSquad}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.04] px-3.5 text-xs font-semibold text-zinc-300 transition-colors hover:border-red-500/40 hover:text-red-300 whitespace-nowrap"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span>{isCaptain ? 'Disolver escuadra (demo)' : 'Salir de la escuadra'}</span>
        </button>
      </div>

      {/* Ficha principal del equipo */}
      <section className="glass-panel rounded-3xl p-6 sm:p-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p
              className={`inline-flex items-center gap-1.5 text-xs font-bold tracking-wider ${
                isComplete ? 'text-emerald-400' : 'text-amber-400'
              }`}
            >
              {isComplete && <CheckCircle2 className="h-4 w-4" />}
              {isComplete
                ? 'EQUIPO COMPLETO (4/4) · INSCRIPCIÓN CONFIRMADA (DEMO)'
                : `EQUIPO INCOMPLETO (${userSquad.members.length}/4) · FALTAN ${openSlots} ${
                    openSlots === 1 ? 'INTEGRANTE' : 'INTEGRANTES'
                  }`}
            </p>
            <h1 className="mt-1.5 font-display text-4xl font-extrabold tracking-wide text-white sm:text-5xl">
              {userSquad.name}
            </h1>
            <p className="mt-1 text-xs text-zinc-400">
              Torneo Escuadras · 15 de diciembre de 2026 ·{' '}
              <span className="font-semibold text-sky-300">20.000 DIAMANTES</span>
            </p>
          </div>

          {/* Resumen de metadatos del equipo */}
          <dl className="grid grid-cols-2 gap-x-6 gap-y-3 rounded-2xl border border-white/[0.09] bg-black/40 p-4 text-xs sm:grid-cols-3">
            <div>
              <dt className="text-zinc-500">País</dt>
              <dd className="mt-0.5 font-semibold text-zinc-100">{userSquad.country}</dd>
            </div>
            <div>
              <dt className="text-zinc-500">Capitán</dt>
              <dd className="mt-0.5 font-semibold text-zinc-100">{captainMember?.name}</dd>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <dt className="flex items-center gap-1 text-zinc-500">
                <KeyRound className="h-3 w-3 text-sky-400" />
                Código de equipo
              </dt>
              <dd className="mt-0.5 font-mono-num text-sm font-extrabold tracking-widest text-sky-300">
                {userSquad.teamCode}
              </dd>
            </div>
          </dl>
        </div>

        {/* Aviso de permisos si el usuario es integrante regular */}
        {!isCaptain && (
          <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-white/[0.08] bg-black/35 px-4 py-3 text-xs text-zinc-300">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
            <span>
              Estás viendo los datos de tu escuadra como integrante. Solamente el líder ({captainMember?.name}) cuenta con permisos de administración.
            </span>
          </div>
        )}

        {/* 4 Espacios explícitos para jugadores con estado Ocupado / Disponible */}
        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SLOT_LABELS.map((slotLabel, idx) => {
            const member = userSquad.members[idx];
            if (member) {
              const isCap = idx === 0;
              return (
                <div
                  key={member.playerId}
                  className="flex flex-col justify-between rounded-2xl border border-white/[0.11] bg-[#0B0C12] p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-orange-400">
                      {isCap && <Crown className="h-3.5 w-3.5 text-amber-400" />}
                      {idx + 1}. {slotLabel}
                    </span>
                    <span className="text-[11px] font-bold text-emerald-400">Ocupado</span>
                  </div>

                  <div className="mt-4 flex items-center gap-3">
                    <PlayerAvatar
                      name={member.name}
                      avatarUrl={member.avatarUrl}
                      accentColor={member.accentColor}
                      size="md"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-white">{member.name}</p>
                      <p className="text-xs text-zinc-400">{member.country}</p>
                    </div>
                  </div>

                  {isCaptain && !isCap && (
                    <button
                      type="button"
                      onClick={() => onRemoveDemoTeammate(member.playerId)}
                      className="mt-4 border-t border-white/[0.07] pt-3 text-left text-[11px] font-medium text-zinc-400 hover:text-red-400"
                    >
                      Quitar integrante (demo)
                    </button>
                  )}
                </div>
              );
            }

            return (
              <div
                key={slotLabel}
                className="flex flex-col justify-between rounded-2xl border border-dashed border-white/[0.15] bg-black/30 p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-zinc-400">
                    {idx + 1}. {slotLabel}
                  </span>
                  <span className="text-[11px] font-semibold text-amber-400">Disponible</span>
                </div>
                <p className="mt-6 text-xs leading-relaxed text-zinc-400">
                  Espacio disponible. Compartí el código{' '}
                  <strong className="font-mono text-sky-300">{userSquad.teamCode}</strong> para sumar a tu compañero.
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Compartir código de equipo (Copiar código, WhatsApp y Discord) */}
      <section className="space-y-5 rounded-3xl border border-white/[0.09] bg-[#0F1016] p-6 sm:p-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-xs font-bold tracking-[0.22em] text-sky-400">
              COMPARTIR CÓDIGO DE EQUIPO
            </p>
            <h2 className="mt-1 font-display text-3xl font-extrabold tracking-wide text-white">
              INVITÁ A TUS COMPAÑEROS
            </h2>
            <p className="mt-1 text-sm text-zinc-400">
              Compartí el código de tu escuadra con los otros tres jugadores para completar los 4 cupos del torneo.
            </p>
          </div>
          <div className="shrink-0 rounded-2xl border border-sky-400/25 bg-black/50 px-5 py-3 text-center">
            <p className="text-[10px] font-semibold tracking-wider text-zinc-400">TU CÓDIGO</p>
            <p className="font-mono-num text-2xl font-extrabold tracking-[0.18em] text-sky-300">
              {userSquad.teamCode}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-3">
          <button
            type="button"
            onClick={handleCopyCode}
            className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-2xl border border-white/[0.15] bg-white/[0.06] px-5 text-xs font-bold text-white transition-colors hover:bg-white/[0.12] sm:text-sm whitespace-nowrap"
          >
            {feedback === 'code' ? (
              <>
                <Check className="h-4 w-4 text-emerald-400" />
                <span>Código copiado</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                <span>Copiar código</span>
              </>
            )}
          </button>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-2xl bg-[#25D366] px-5 text-xs font-extrabold tracking-wide text-zinc-950 transition-all hover:-translate-y-0.5 hover:bg-[#22C35E] sm:text-sm whitespace-nowrap"
          >
            <WhatsAppSvg className="h-5 w-5 shrink-0" />
            <span>Compartir por WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={handleDiscordShare}
            className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-2xl bg-[#5865F2] px-5 text-xs font-extrabold tracking-wide text-white transition-all hover:-translate-y-0.5 hover:bg-[#4E5BE5] sm:text-sm whitespace-nowrap"
          >
            <DiscordSvg className="h-5 w-5 shrink-0" />
            <span>
              {feedback === 'discord' ? 'Copiado para Discord' : 'Compartir por Discord'}
            </span>
          </button>
        </div>

        {feedback && (
          <p className="text-xs font-medium text-emerald-400">
            {feedback === 'code'
              ? `Código ${userSquad.teamCode} copiado al portapapeles.`
              : 'Mensaje con el código de equipo copiado al portapapeles para pegar en Discord.'}
          </p>
        )}

        {/* Controles de administración exclusivos del líder (demo) */}
        {isCaptain && !isComplete && (
          <div className="flex flex-col gap-3 border-t border-white/[0.08] pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-zinc-400">
              Controles de líder (demo): probá cómo se ocupa un espacio disponible con un integrante de demostración.
            </p>
            <button
              type="button"
              onClick={onSimulateTeammateJoin}
              className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl border border-sky-400/35 bg-sky-500/10 px-4 text-xs font-bold text-sky-300 transition-colors hover:bg-sky-500/20 whitespace-nowrap"
            >
              <UserPlus className="h-4 w-4" />
              <span>Simular incorporación (demo)</span>
            </button>
          </div>
        )}
      </section>

      {/* Nota técnica backend PHP + JSON */}
      <div className="flex items-start gap-2.5 rounded-2xl border border-white/[0.07] bg-[#0B0C10] p-4 text-xs text-zinc-400">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
        <p className="leading-relaxed">
          <strong className="text-zinc-200">Preparado para backend PHP y almacenamiento JSON:</strong> la unicidad del código de equipo por torneo, la incorporación de integrantes, el límite estricto de 4 jugadores y los permisos de capitán se validarán en el servidor.
        </p>
      </div>
    </div>
  );
}
