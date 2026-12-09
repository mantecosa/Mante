import { memo, useEffect, useState } from 'react';
import { ArrowUpRight, Calendar, Clock } from 'lucide-react';
import { motion } from 'motion/react';
import { SITE_CONFIG } from '../data/demoData';
import type { UpcomingTournament } from '../types/domain';
import { getArgentinaCountdownParts, padTwo } from '../utils/format';
import { DiamondSvg } from './BrandIcons';

interface TournamentCountdownsSectionProps {
  tournaments: UpcomingTournament[];
  onSelectTournamentAction: (tournament: UpcomingTournament) => void;
}

/**
 * Hoja aislada que actualiza únicamente los 4 dígitos cada segundo,
 * evitando re-renderizar las tarjetas, imágenes de fondo y botones.
 * Pausa el temporizador cuando la pestaña no está visible.
 */
const CountdownTimerGrid = memo(function CountdownTimerGrid({
  dateISO,
  startTimeArgentina,
  title,
}: {
  dateISO: string;
  startTimeArgentina: string | null;
  title: string;
}) {
  const [nowMs, setNowMs] = useState(() => Date.now());

  useEffect(() => {
    let intervalId: number | null = null;

    const start = () => {
      if (intervalId !== null) return;
      setNowMs(Date.now());
      intervalId = window.setInterval(() => setNowMs(Date.now()), 1000);
    };

    const stop = () => {
      if (intervalId !== null) {
        window.clearInterval(intervalId);
        intervalId = null;
      }
    };

    const handleVisibility = () => {
      if (document.hidden) {
        stop();
      } else {
        start();
      }
    };

    if (!document.hidden) {
      start();
    }
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      stop();
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  const parts = getArgentinaCountdownParts(dateISO, startTimeArgentina, nowMs);

  if (parts.isStarted) {
    return (
      <div className="rounded-2xl border border-white/15 bg-[#06080E]/80 px-4 py-5 text-center">
        <p className="font-display text-2xl font-bold text-orange-400">
          Fecha alcanzada · Consultá la sala oficial
        </p>
      </div>
    );
  }

  const units = [
    { label: 'Días', value: String(parts.days) },
    { label: 'Horas', value: padTwo(parts.hours) },
    { label: 'Minutos', value: padTwo(parts.minutes) },
    { label: 'Segundos', value: padTwo(parts.seconds) },
  ];

  return (
    <div
      className="grid grid-cols-4 gap-2 sm:gap-3"
      aria-label={`Cuenta regresiva para ${title}`}
    >
      {units.map((unit) => (
        <div
          key={unit.label}
          className="flex flex-col items-center justify-center rounded-2xl border border-white/[0.14] bg-[#06080E]/78 px-2 py-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] sm:py-4"
        >
          <span className="font-mono-num text-2xl font-bold leading-none text-white sm:text-3xl">
            {unit.value}
          </span>
          <span className="mt-1.5 text-[10px] font-medium tracking-wide text-zinc-300 sm:text-xs">
            {unit.label}
          </span>
        </div>
      ))}
    </div>
  );
});

const GlassCountdownCard = memo(function GlassCountdownCard({
  tournament,
  index,
  onSelectTournamentAction,
}: {
  tournament: UpcomingTournament;
  index: number;
  onSelectTournamentAction: (tournament: UpcomingTournament) => void;
}) {
  const [bgSrc, setBgSrc] = useState<string>(SITE_CONFIG.worldCupImageUrl);
  const isSquad = tournament.modeKey === 'squad';

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="group relative overflow-hidden rounded-[28px] border border-white/[0.15] bg-[#0B0D12] p-6 shadow-[0_22px_52px_-18px_rgba(0,0,0,0.88)] transition-colors duration-200 hover:border-sky-400/35 sm:p-8"
    >
      {/* Fondo completo con la imagen oficial Free Fire World Cup */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src={bgSrc}
          alt={`Fondo competitivo Free Fire World Cup para ${tournament.title}`}
          width={1280}
          height={720}
          referrerPolicy="no-referrer"
          loading="lazy"
          decoding="async"
          onError={() => {
            if (bgSrc !== SITE_CONFIG.worldCupFallbackUrl) {
              setBgSrc(SITE_CONFIG.worldCupFallbackUrl);
            }
          }}
          className={`h-full w-full object-cover transition-transform duration-500 ease-out md:group-hover:scale-[1.04] ${
            isSquad ? 'object-[center_35%]' : 'object-[right_35%]'
          }`}
        />
        {/* Capas oscuras y degradados optimizados (sin backdrop-blur múltiple en scroll móvil) */}
        <div className="absolute inset-0 bg-[#07080D]/74" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#06070B]/88 via-[#070910]/68 to-[#050609]/92" />
        <div
          className={`absolute inset-0 ${
            isSquad
              ? 'bg-[radial-gradient(circle_at_82%_18%,rgba(56,189,248,0.22),transparent_55%)]'
              : 'bg-[radial-gradient(circle_at_18%_18%,rgba(249,115,22,0.2),transparent_55%)]'
          }`}
        />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
      </div>

      {/* Contenido en primer plano con máxima legibilidad */}
      <div className="relative z-10 flex h-full flex-col justify-between">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
            <span className="tracking-wider text-zinc-200">
              {tournament.modeLabel}{' '}
              <span aria-hidden="true" className="mx-1.5 text-zinc-500">
                ·
              </span>{' '}
              Inscripción <span className="text-emerald-400">{tournament.entryLabel}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono-num text-zinc-200">
              <Calendar className="h-3.5 w-3.5 text-orange-400" />
              {tournament.displayDate}
            </span>
          </div>

          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-wide text-white sm:text-4xl">
            {tournament.title}
          </h2>

          {/* Premio protagonista con Diamante Cristalino Azul estilo Free Fire */}
          <div className="mt-5 rounded-2xl border border-sky-400/25 bg-[#06080E]/76 px-4 py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] sm:px-5">
            <p className="text-[11px] font-semibold tracking-wider text-sky-200/80">
              PREMIO PARA EL GANADOR
            </p>
            <div className="mt-2 flex items-center gap-3.5">
              <DiamondSvg className="h-9 w-9 shrink-0 sm:h-11 sm:w-11" />
              <p className="bg-gradient-to-r from-sky-100 via-cyan-300 to-sky-400 bg-clip-text font-display text-4xl font-extrabold leading-none tracking-wide text-transparent sm:text-5xl">
                {tournament.prizeLabel}
              </p>
            </div>
          </div>

          {/* Contador regresivo aislado para 0 re-renders en la tarjeta */}
          <div className="mt-5">
            <CountdownTimerGrid
              dateISO={tournament.dateISO}
              startTimeArgentina={tournament.startTimeArgentina}
              title={tournament.title}
            />

            <p className="mt-3 flex items-center gap-1.5 text-xs text-zinc-300/90">
              <Clock className="h-3.5 w-3.5 shrink-0 text-sky-400" />
              <span>
                {tournament.startTimeArgentina
                  ? `Inicio: ${tournament.startTimeArgentina} hs · ${SITE_CONFIG.timezoneLabel}`
                  : `Horario exacto a confirmar · ${SITE_CONFIG.timezoneLabel}`}
              </span>
            </p>
          </div>
        </div>

        <div className="mt-7">
          <button
            type="button"
            onClick={() => onSelectTournamentAction(tournament)}
            className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-2xl border border-white/[0.18] bg-white/[0.12] px-5 text-sm font-bold tracking-wide text-white transition-colors duration-200 hover:border-orange-400/70 hover:bg-orange-500 hover:text-zinc-950 active:scale-[0.99] whitespace-nowrap"
          >
            <span>{isSquad ? 'INSCRIBIRME' : 'INSCRIBIRME EN SOLITARIO'}</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </motion.article>
  );
});

export const TournamentCountdownsSection = memo(function TournamentCountdownsSection({
  tournaments,
  onSelectTournamentAction,
}: TournamentCountdownsSectionProps) {
  return (
    <section id="torneos" className="relative z-10 mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
      {/* Halo ambiental mediante radial-gradient (sin filter blur costoso) */}
      <div
        className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 h-96 -translate-y-1/2 bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.1)_0%,rgba(249,115,22,0.06)_45%,transparent_72%)]"
        aria-hidden="true"
      />

      <div className="mb-8 flex flex-col gap-2 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-display text-xs font-bold tracking-[0.24em] text-orange-400 sm:text-sm">
            CALENDARIO OFICIAL · DICIEMBRE 2026
          </p>
          <h2 className="mt-1 font-display text-3xl font-extrabold tracking-wide text-white sm:text-5xl">
            PRÓXIMOS TORNEOS
          </h2>
        </div>
        <p className="text-xs text-zinc-400 sm:text-sm">
          30.000 diamantes en premios · Inscripción 100% gratuita
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-7">
        {tournaments.map((tournament, idx) => (
          <GlassCountdownCard
            key={tournament.id}
            tournament={tournament}
            index={idx}
            onSelectTournamentAction={onSelectTournamentAction}
          />
        ))}
      </div>
    </section>
  );
});
