import { memo } from 'react';
import { ArrowDownRight, ArrowUpRight, Trophy } from 'lucide-react';
import { motion } from 'motion/react';
import { SITE_CONFIG } from '../data/demoData';
import type { PastTournamentRecord, UpcomingTournament } from '../types/domain';
import { ChampionShieldSvg, ComposioCrestSvg, DiamondSvg } from './BrandIcons';

interface TrophiesChampionshipsSectionProps {
  upcomingTournaments: UpcomingTournament[];
  pastTournaments: PastTournamentRecord[];
  onSelectTournamentAction: (tournament: UpcomingTournament) => void;
  onScrollToHistory: () => void;
}

export const TrophiesChampionshipsSection = memo(function TrophiesChampionshipsSection({
  upcomingTournaments,
  pastTournaments,
  onSelectTournamentAction,
  onScrollToHistory,
}: TrophiesChampionshipsSectionProps) {
  const squadTournament = upcomingTournaments.find((t) => t.modeKey === 'squad') ?? null;
  const soloTournament = upcomingTournaments.find((t) => t.modeKey === 'solo') ?? null;

  const latestSquadChampion = pastTournaments.find((p) => p.mode === 'ESCUADRA') ?? null;
  const latestSoloChampion = pastTournaments.find((p) => p.mode === 'SOLITARIO') ?? null;

  const showcases = [
    {
      id: 'cup-squads',
      title: 'COPA ESCUADRAS COMPOSIO FF',
      division: 'DIVISIÓN ESCUADRAS · 4 JUGADORES',
      dateLabel: squadTournament?.displayDate ?? '15 de diciembre de 2026',
      prizeLabel: squadTournament?.prizeLabel ?? '20.000 DIAMANTES',
      prizeDetail: 'Premio compartido en partes iguales entre los 4 integrantes (5.000 por jugador).',
      trophyImage: SITE_CONFIG.trophySquadImageUrl,
      trophyAlt: 'Trofeo tridimensional oficial Copa Escuadras COMPOSIO FF',
      championRecord: latestSquadChampion,
      tournament: squadTournament,
      ctaLabel: 'INSCRIBIR ESCUADRA',
    },
    {
      id: 'cup-solo',
      title: 'CORONA SOLITARIO COMPOSIO FF',
      division: 'DIVISIÓN INDIVIDUAL · SOLO',
      dateLabel: soloTournament?.displayDate ?? '16 de diciembre de 2026',
      prizeLabel: soloTournament?.prizeLabel ?? '10.000 DIAMANTES',
      prizeDetail: 'Premio único asignado íntegramente al jugador campeón verificado.',
      trophyImage: SITE_CONFIG.trophySoloImageUrl,
      trophyAlt: 'Trofeo tridimensional oficial Corona Solitario COMPOSIO FF',
      championRecord: latestSoloChampion,
      tournament: soloTournament,
      ctaLabel: 'INSCRIBIRME EN SOLITARIO',
    },
  ];

  return (
    <section
      id="campeonatos"
      aria-labelledby="championships-trophies-heading"
      className="perf-section relative mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-22"
    >
      {/* Encabezado de vitrina de campeonatos */}
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="flex items-center gap-2.5">
            <ChampionShieldSvg className="h-7 w-7" />
            <p className="font-display text-xs font-bold tracking-[0.26em] text-sky-400 sm:text-sm">
              CIRCUITO OFICIAL · COMPOSIO FF
            </p>
          </div>
          <h2
            id="championships-trophies-heading"
            className="mt-2 font-display text-3xl font-extrabold tracking-wide text-white sm:text-5xl"
          >
            TROFEOS Y CAMPEONATOS
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Dos títulos oficiales por edición respaldados por nuestro historial público de ganadores
            verificados.
          </p>
        </div>

        <button
          type="button"
          onClick={onScrollToHistory}
          className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 self-start text-xs font-bold tracking-[0.16em] text-sky-300 transition-colors hover:text-white md:self-auto whitespace-nowrap"
        >
          <span>VER HISTORIAL DE CAMPEONES</span>
          <ArrowDownRight className="h-4 w-4" />
        </button>
      </div>

      {/* Vitrina 3D de trofeos en dos columnas cinematográficas */}
      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-7">
        {showcases.map((item, idx) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="esports-frame group flex flex-col overflow-hidden rounded-[26px]"
          >
            {/* Escenario del trofeo 3D */}
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#04070F]">
              <img
                src={item.trophyImage}
                alt={item.trophyAlt}
                width={1024}
                height={768}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center transition-transform duration-500 ease-out md:group-hover:scale-[1.04]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060B18] via-transparent to-[#04070F]/45" />

              {/* Insignia superior del escudo COMPOSIO FF */}
              <div className="absolute left-5 top-4 flex items-center gap-2.5">
                <ComposioCrestSvg className="h-9 w-8" />
                <span className="font-display text-xs font-bold tracking-[0.22em] text-sky-200">
                  {item.division}
                </span>
              </div>

              <span className="absolute right-5 top-5 font-mono-num text-xs font-semibold text-slate-200">
                {item.dateLabel}
              </span>
            </div>

            {/* Información oficial del campeonato y enlace real con el historial */}
            <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
              <div>
                <h3 className="font-display text-3xl font-extrabold tracking-wide text-white">
                  {item.title}
                </h3>

                <div className="mt-4 flex items-center gap-2.5">
                  <DiamondSvg className="h-7 w-7 shrink-0" />
                  <span className="bg-gradient-to-r from-white via-sky-200 to-sky-400 bg-clip-text font-display text-3xl font-extrabold tracking-wide text-transparent">
                    {item.prizeLabel}
                  </span>
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{item.prizeDetail}</p>

                {/* Integración directa con el campeón real del historial (sin inventar datos) */}
                {item.championRecord && (
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] pt-4 text-xs">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-slate-400">
                      <Trophy className="h-3.5 w-3.5 text-orange-400" />
                      Último campeón registrado ({item.championRecord.date}):
                    </span>
                    <span className="font-display text-sm font-bold tracking-wider text-sky-300">
                      {item.championRecord.winnerTeamName
                        ? `${item.championRecord.winnerTeamName} · ${item.championRecord.nationality}`
                        : `Ganador oficial · ${item.championRecord.nationality}`}
                    </span>
                  </div>
                )}
              </div>

              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                {item.tournament && (
                  <button
                    type="button"
                    onClick={() => onSelectTournamentAction(item.tournament!)}
                    className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#1D7AFC] to-[#0284C7] px-5 text-xs font-extrabold tracking-wider text-white transition-all hover:brightness-110 whitespace-nowrap"
                  >
                    <span>{item.ctaLabel}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={onScrollToHistory}
                  className="inline-flex min-h-[46px] items-center justify-center rounded-xl border border-white/[0.12] bg-white/[0.04] px-4 text-xs font-semibold text-slate-200 transition-colors hover:border-sky-400/40 hover:text-white whitespace-nowrap"
                >
                  Ver resultados
                </button>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
});
