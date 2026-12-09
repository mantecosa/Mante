import { ArrowRight, CheckCircle2, FileText, LogOut, Server, Shield, Trophy } from 'lucide-react';
import { DiamondSvg } from '../components/BrandIcons';
import { PlayerAvatar } from '../components/MediaBanner';
import { apiClientConfig } from '../services/apiClient';
import type {
  AppRouteView,
  AuthUser,
  SoloRegistration,
  UpcomingTournament,
  UserSquad,
} from '../types/domain';

interface PlayerPanelViewProps {
  user: AuthUser | null;
  tournaments: UpcomingTournament[];
  userSquad: UserSquad | null;
  soloRegistration: SoloRegistration | null;
  onOpenAuth: () => void;
  onSignOut: () => void;
  onNavigate: (view: AppRouteView) => void;
  onOpenSquadEnroll: () => void;
  onOpenSoloModal: () => void;
  onOpenRules: () => void;
}

export function PlayerPanelView({
  user,
  tournaments,
  userSquad,
  soloRegistration,
  onOpenAuth,
  onSignOut,
  onNavigate,
  onOpenSquadEnroll,
  onOpenSoloModal,
  onOpenRules,
}: PlayerPanelViewProps) {
  if (!user) {
    return (
      <div className="mx-auto max-w-lg px-5 py-24 sm:px-8">
        <div className="glass-panel rounded-3xl p-8 text-center">
          <h1 className="font-display text-4xl font-extrabold tracking-wide text-white">
            MI PERFIL
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-zinc-300">
            Iniciá sesión con tu cuenta de Google para elegir en qué torneos participar, gestionar tu escuadra y consultar tus inscripciones.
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

  const squadComplete = userSquad ? userSquad.members.length === userSquad.maxMembers : false;
  const enrolledCount = (userSquad ? 1 : 0) + (soloRegistration ? 1 : 0);

  return (
    <div className="mx-auto max-w-5xl space-y-7 px-5 pb-20 pt-24 sm:px-8 md:pt-28">
      {/* Perfil personal de Google */}
      <section className="glass-panel rounded-3xl p-6 sm:p-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <PlayerAvatar
              name={user.name}
              avatarUrl={user.avatarUrl}
              accentColor={user.accentColor}
              size="xl"
            />
            <div className="min-w-0">
              <p className="font-display text-xs font-bold tracking-[0.22em] text-sky-400">
                MI PERFIL · IDENTIDAD GOOGLE (DEMO)
              </p>
              <h1 className="mt-0.5 truncate font-display text-3xl font-extrabold tracking-wide text-white sm:text-4xl">
                {user.name}
              </h1>
              <p className="truncate text-sm text-zinc-400">{user.email}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenRules}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.04] px-4 text-xs font-semibold text-zinc-200 transition-colors hover:border-orange-500/45 hover:text-white whitespace-nowrap shrink-0"
            >
              <FileText className="h-4 w-4 text-orange-400" />
              <span>Reglas del torneo</span>
            </button>

            <button
              type="button"
              onClick={onSignOut}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.04] px-4 text-xs font-semibold text-zinc-200 transition-colors hover:border-red-500/40 hover:text-red-300 whitespace-nowrap shrink-0"
            >
              <LogOut className="h-4 w-4" />
              <span>Cerrar sesión</span>
            </button>
          </div>
        </div>

        {/* Resumen rápido: Mis torneos y Escuadra */}
        <div className="mt-6 grid grid-cols-1 gap-4 border-t border-white/[0.09] pt-6 sm:grid-cols-2">
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-black/35 p-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500/15 text-orange-400">
                <Trophy className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs text-zinc-400">Mis torneos</p>
                <p className="text-sm font-bold text-white">
                  {enrolledCount === 0
                    ? 'Sin inscripciones aún'
                    : `${enrolledCount} ${enrolledCount === 1 ? 'torneo activo' : 'torneos activos'}`}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('my-tournaments')}
              className="text-xs font-bold text-orange-400 hover:text-orange-300 whitespace-nowrap"
            >
              Ver todos
            </button>
          </div>

          <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-black/35 p-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/15 text-sky-400">
                <Shield className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs text-zinc-400">Mi escuadra</p>
                <p className="text-sm font-bold text-white">
                  {userSquad
                    ? `${userSquad.name} (${userSquad.members.length}/4)`
                    : 'Sin escuadra todavía'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('squads')}
              className="text-xs font-bold text-sky-400 hover:text-sky-300 whitespace-nowrap"
            >
              {userSquad ? 'Administrar' : 'Crear / Unirme'}
            </button>
          </div>
        </div>
      </section>

      {/* Elegir torneo para inscribirse (el registro con Google NO inscribe automáticamente) */}
      <section className="space-y-4">
        <div>
          <h2 className="font-display text-3xl font-extrabold tracking-wide text-white">
            ELEGÍ TU TORNEO
          </h2>
          <p className="text-xs text-zinc-400">
            Tu cuenta ya está creada. Ahora seleccioná en qué competencia querés inscribirte gratuitamente.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {tournaments.map((t) => {
            const isSquadMode = t.modeKey === 'squad';

            let statusText = 'Disponible para inscribirse';
            let statusColor = 'text-zinc-400';
            let isEnrolled = false;

            if (isSquadMode && userSquad) {
              isEnrolled = true;
              statusText = squadComplete
                ? 'Equipo completo (4/4)'
                : `Equipo incompleto (${userSquad.members.length}/4)`;
              statusColor = squadComplete ? 'text-emerald-400' : 'text-amber-400';
            } else if (!isSquadMode && soloRegistration) {
              isEnrolled = true;
              statusText = soloRegistration.status;
              statusColor = 'text-emerald-400';
            }

            return (
              <article
                key={t.id}
                className="flex flex-col justify-between rounded-3xl border border-white/[0.09] bg-[#0F1016] p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-zinc-400">
                    <span className="font-semibold text-zinc-200">{t.modeLabel}</span>
                    <span className="font-mono-num">{t.displayDate}</span>
                  </div>

                  <h3 className="mt-2 font-display text-2xl font-extrabold tracking-wide text-white">
                    {t.title}
                  </h3>

                  <p className="mt-2 inline-flex items-center gap-2 bg-gradient-to-r from-sky-100 via-cyan-300 to-sky-400 bg-clip-text font-display text-2xl font-extrabold text-transparent">
                    <DiamondSvg className="h-6 w-6" />
                    {t.prizeLabel}
                  </p>

                  <div className="mt-4 flex items-center justify-between border-t border-white/[0.07] pt-4 text-xs">
                    <span className="text-zinc-400">Estado</span>
                    <span className={`inline-flex items-center gap-1.5 font-semibold ${statusColor}`}>
                      {isEnrolled && <CheckCircle2 className="h-3.5 w-3.5" />}
                      {statusText}
                    </span>
                  </div>
                </div>

                <div className="mt-5">
                  {isSquadMode ? (
                    <button
                      type="button"
                      onClick={() => (userSquad ? onNavigate('squads') : onOpenSquadEnroll())}
                      className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl bg-orange-500 px-4 text-xs font-extrabold tracking-wide text-zinc-950 transition-colors hover:bg-orange-400"
                    >
                      <span>{userSquad ? 'Ver mi panel de escuadra' : 'INSCRIBIRME'}</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={onOpenSoloModal}
                      className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl border border-sky-400/35 bg-sky-500/12 px-4 text-xs font-extrabold tracking-wide text-sky-200 transition-colors hover:bg-sky-500 hover:text-zinc-950"
                    >
                      <span>
                        {soloRegistration
                          ? 'Ver mi inscripción solitario'
                          : 'Inscribirme en solitario'}
                      </span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Nota técnica backend PHP + JSON */}
      <div className="flex flex-col gap-2 rounded-2xl border border-white/[0.07] bg-[#0B0C10] p-4 text-xs text-zinc-400 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-2.5">
          <Server className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
          <p className="leading-relaxed">
            Google OAuth (solo identidad básica), la validación de códigos de equipo únicos y las inscripciones definitivas se conectarán posteriormente al backend PHP con almacenamiento JSON (<code className="font-mono text-zinc-200">VITE_API_BASE_URL</code>).
          </p>
        </div>
        <span className="shrink-0 font-mono-num font-semibold text-sky-400">
          {apiClientConfig.isDemoMode ? 'Modo demo' : 'API activa'}
        </span>
      </div>
    </div>
  );
}
