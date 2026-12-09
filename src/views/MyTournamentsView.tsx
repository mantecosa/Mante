import { ArrowRight, Calendar, CheckCircle2, Globe, Hash, Shield, Trophy } from 'lucide-react';
import { DiamondSvg } from '../components/BrandIcons';
import type {
  AppRouteView,
  AuthUser,
  SoloRegistration,
  TournamentRegistrationStatus,
  UpcomingTournament,
  UserSquad,
} from '../types/domain';

interface MyTournamentsViewProps {
  user: AuthUser | null;
  tournaments: UpcomingTournament[];
  userSquad: UserSquad | null;
  soloRegistration: SoloRegistration | null;
  onOpenAuth: () => void;
  onNavigate: (view: AppRouteView) => void;
  onExploreTournaments: () => void;
  onCancelSoloDemo: () => void;
}

function getStatusColorClass(status: TournamentRegistrationStatus): string {
  switch (status) {
    case 'Equipo completo':
    case 'Inscripción confirmada':
      return 'text-emerald-400';
    case 'Equipo incompleto':
    case 'Inscripción pendiente':
      return 'text-amber-400';
    case 'Torneo iniciado':
      return 'text-sky-400';
    case 'Torneo finalizado':
      return 'text-zinc-400';
  }
}

export function MyTournamentsView({
  user,
  tournaments,
  userSquad,
  soloRegistration,
  onOpenAuth,
  onNavigate,
  onExploreTournaments,
  onCancelSoloDemo,
}: MyTournamentsViewProps) {
  if (!user) {
    return (
      <div className="mx-auto max-w-lg px-5 py-24 sm:px-8">
        <div className="glass-panel rounded-3xl p-8 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-500/15 text-orange-400">
            <Trophy className="h-7 w-7" />
          </div>
          <h1 className="mt-5 font-display text-4xl font-extrabold tracking-wide text-white">
            MIS TORNEOS
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-zinc-300">
            Iniciá sesión con Google para consultar los torneos en los que estás inscrito, el estado de tu escuadra y tus datos de participación.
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

  const squadTournament = tournaments.find((t) => t.modeKey === 'squad');
  const soloTournament = tournaments.find((t) => t.modeKey === 'solo');

  const hasAnyRegistration = Boolean(userSquad || soloRegistration);

  return (
    <div className="mx-auto max-w-5xl space-y-7 px-5 pb-20 pt-24 sm:px-8 md:pt-28">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-display text-xs font-bold tracking-[0.24em] text-orange-400">
            INSCRIPCIONES ACTIVAS · {user.name.toUpperCase()}
          </p>
          <h1 className="mt-1 font-display text-4xl font-extrabold tracking-wide text-white sm:text-5xl">
            MIS TORNEOS
          </h1>
        </div>
        <button
          type="button"
          onClick={onExploreTournaments}
          className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.04] px-4 text-xs font-semibold text-zinc-200 transition-colors hover:border-orange-500/40 hover:text-white whitespace-nowrap shrink-0"
        >
          <span>Explorar próximos torneos</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {!hasAnyRegistration ? (
        <section className="glass-panel rounded-3xl px-6 py-16 text-center sm:px-10">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-sky-400/25 bg-sky-500/10 text-sky-400">
            <Trophy className="h-8 w-8" />
          </div>
          <h2 className="mt-6 font-display text-3xl font-extrabold tracking-wide text-white sm:text-4xl">
            Todavía no participas en ningún torneo. ¡Es hora de entrar a la arena!
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-zinc-400">
            Elegí entre el Torneo de Escuadras (20.000 diamantes) o el Torneo Solitario (10.000 diamantes). La inscripción es completamente gratuita.
          </p>
          <button
            type="button"
            onClick={onExploreTournaments}
            className="mt-7 inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-2xl bg-orange-500 px-7 text-sm font-extrabold tracking-wide text-zinc-950 transition-all hover:-translate-y-0.5 hover:bg-orange-400"
          >
            <span>Explorar próximos torneos</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </section>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Tarjeta de Torneo de Escuadras (si el usuario tiene escuadra) */}
          {userSquad && squadTournament && (() => {
            const isComplete = userSquad.members.length >= userSquad.maxMembers;
            const status: TournamentRegistrationStatus = isComplete
              ? 'Equipo completo'
              : 'Equipo incompleto';

            return (
              <article className="glass-panel flex flex-col justify-between rounded-3xl p-6 sm:p-7">
                <div>
                  <div className="flex items-center justify-between gap-3 text-xs">
                    <span className="font-semibold tracking-wider text-zinc-300">
                      ESCUADRA · {squadTournament.modeLabel}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono-num text-zinc-400">
                      <Calendar className="h-3.5 w-3.5 text-orange-400" />
                      {squadTournament.displayDate}
                    </span>
                  </div>

                  <h2 className="mt-3 font-display text-3xl font-extrabold tracking-wide text-white">
                    {squadTournament.title}
                  </h2>

                  <div className="mt-3 inline-flex items-center gap-2 bg-gradient-to-r from-sky-100 via-cyan-300 to-sky-400 bg-clip-text font-display text-2xl font-extrabold text-transparent">
                    <DiamondSvg className="h-6 w-6" />
                    <span>{squadTournament.prizeLabel}</span>
                  </div>

                  {/* Estado e información de escuadra */}
                  <div className="mt-5 space-y-3 border-t border-white/[0.08] pt-4 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-zinc-400">Estado de inscripción</span>
                      <span
                        className={`inline-flex items-center gap-1.5 font-bold ${getStatusColorClass(
                          status
                        )}`}
                      >
                        {isComplete && <CheckCircle2 className="h-3.5 w-3.5" />}
                        {status}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-zinc-400">Escuadra</span>
                      <span className="inline-flex items-center gap-1.5 font-semibold text-white">
                        <Shield className="h-3.5 w-3.5 text-orange-400" />
                        {userSquad.name} ({userSquad.country})
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-zinc-400">Código de equipo</span>
                      <span className="font-mono-num font-bold tracking-wider text-sky-300">
                        {userSquad.teamCode}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-zinc-400">Integrantes</span>
                      <span className="font-mono-num font-bold text-zinc-100">
                        {userSquad.members.length}/{userSquad.maxMembers} jugadores
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => onNavigate('squads')}
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl bg-orange-500 px-5 text-sm font-extrabold text-zinc-950 transition-colors hover:bg-orange-400"
                  >
                    <span>Ver detalles de mi escuadra</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
            );
          })()}

          {/* Tarjeta de Torneo Solitario (si el usuario se inscribió en solitario) */}
          {soloRegistration && soloTournament && (
            <article className="glass-panel flex flex-col justify-between rounded-3xl p-6 sm:p-7">
              <div>
                <div className="flex items-center justify-between gap-3 text-xs">
                  <span className="font-semibold tracking-wider text-zinc-300">
                    SOLITARIO · {soloTournament.modeLabel}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono-num text-zinc-400">
                    <Calendar className="h-3.5 w-3.5 text-orange-400" />
                    {soloTournament.displayDate}
                  </span>
                </div>

                <h2 className="mt-3 font-display text-3xl font-extrabold tracking-wide text-white">
                  {soloTournament.title}
                </h2>

                <div className="mt-3 inline-flex items-center gap-2 bg-gradient-to-r from-sky-100 via-cyan-300 to-sky-400 bg-clip-text font-display text-2xl font-extrabold text-transparent">
                  <DiamondSvg className="h-6 w-6" />
                  <span>{soloTournament.prizeLabel}</span>
                </div>

                {/* Datos de inscripción individual */}
                <div className="mt-5 space-y-3 border-t border-white/[0.08] pt-4 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-zinc-400">Estado de inscripción</span>
                    <span
                      className={`inline-flex items-center gap-1.5 font-bold ${getStatusColorClass(
                        soloRegistration.status
                      )}`}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {soloRegistration.status}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-zinc-400">
                      <Hash className="h-3.5 w-3.5 text-sky-400" />
                      ID de Free Fire
                    </span>
                    <span className="font-mono-num font-bold text-white">
                      {soloRegistration.freeFireId}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-zinc-400">
                      <Globe className="h-3.5 w-3.5 text-sky-400" />
                      País
                    </span>
                    <span className="font-semibold text-zinc-100">
                      {soloRegistration.country}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={onCancelSoloDemo}
                  className="inline-flex min-h-[46px] w-full items-center justify-center rounded-2xl border border-white/[0.12] bg-white/[0.05] px-5 text-xs font-semibold text-zinc-300 transition-colors hover:border-red-500/40 hover:text-red-300"
                >
                  Cancelar inscripción individual (demo)
                </button>
              </div>
            </article>
          )}
        </div>
      )}
    </div>
  );
}
