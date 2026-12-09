import { memo, useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, ChevronUp, Copy, Trophy } from 'lucide-react';
import { motion } from 'motion/react';
import type { PastTournamentRecord } from '../types/domain';
import { CountryFlagSvg, DiamondSvg } from './BrandIcons';

interface PastTournamentsSectionProps {
  records: PastTournamentRecord[];
}

const PastTournamentCard = memo(function PastTournamentCard({
  record,
  index,
}: {
  record: PastTournamentRecord;
  index: number;
}) {
  const [expanded, setExpanded] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyId = (id: string) => {
    navigator.clipboard?.writeText(id).catch(() => {});
    setCopiedId(id);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-sky-400/[0.16] bg-[#060B18] p-6 shadow-[0_18px_45px_-20px_rgba(0,0,0,0.9)] transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-400/40"
    >
      {/* Capa de imagen de fondo únicamente (opacidad reducida sin afectar el texto) */}
      <div
        aria-hidden="true"
        className="history-card-bg pointer-events-none absolute inset-0 opacity-32 transition-transform duration-500 ease-out md:group-hover:scale-[1.04]"
      />
      {/* Capa oscura semitransparente para máxima legibilidad cinematográfica */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#040814]/82 via-[#060D1E]/74 to-[#04070F]/92"
      />
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-sky-300/40 to-transparent" />

      <div className="relative z-10">
        {/* Fecha destacada y modalidad */}
        <div className="flex items-center justify-between gap-3 text-xs">
          <span className="font-mono-num font-bold tracking-wide text-orange-400">
            {record.date}
          </span>
          <span className="font-semibold tracking-wider text-slate-300">
            {record.mode}
          </span>
        </div>

        {/* Ganador y bandera */}
        <div className="mt-5">
          <p className="text-xs text-slate-400">
            {record.mode === 'SOLITARIO' ? 'Campeón individual' : 'Equipo ganador'}
          </p>
          <div className="mt-1.5 flex items-center justify-between gap-3">
            <h3 className="flex items-center gap-2 font-display text-3xl font-extrabold tracking-wide text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]">
              <Trophy className="h-5 w-5 shrink-0 text-orange-400" />
              <span>{record.winnerTeamName ?? 'Ganador oficial'}</span>
            </h3>
            <div className="flex shrink-0 items-center gap-2">
              <CountryFlagSvg code={record.countryCode} />
              <span className="text-xs font-semibold tracking-wide text-slate-200">
                {record.nationality}
              </span>
            </div>
          </div>
        </div>

        {/* Premio obtenido en Diamantes azules cristalinos */}
        <div className="mt-5 flex items-center justify-between border-y border-white/[0.1] py-4">
          <span className="text-xs text-slate-300">Premio obtenido</span>
          <span className="inline-flex items-center gap-2 bg-gradient-to-r from-sky-100 via-cyan-300 to-sky-400 bg-clip-text font-display text-2xl font-extrabold tracking-wide text-transparent">
            <DiamondSvg className="h-6 w-6 shrink-0" />
            {record.prizeLabel}
          </span>
        </div>

        {/* Detalle desplegable de IDs de ganadores */}
        {expanded && (
          <div className="mt-4 space-y-2.5">
            <p className="text-xs font-medium text-slate-300">
              {record.winnerIds.length === 1 ? 'ID del ganador' : 'IDs de los ganadores'}
            </p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {record.winnerIds.map((winnerId, idx) => (
                <button
                  key={`${record.id}-${winnerId}-${idx}`}
                  type="button"
                  onClick={() => handleCopyId(winnerId)}
                  className="flex min-h-[38px] items-center justify-between rounded-xl border border-white/[0.12] bg-[#040814]/88 px-3 py-2 text-left transition-colors hover:border-sky-400/50"
                  title="Copiar ID"
                >
                  <span className="font-mono-num text-xs font-semibold text-white">
                    {winnerId}
                  </span>
                  {copiedId === winnerId ? (
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 text-slate-400" />
                  )}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Botón Ver resultados */}
      <div className="relative z-10 mt-6">
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-white/[0.14] bg-[#060E20]/82 px-4 text-xs font-semibold text-white transition-colors hover:border-sky-400/50 hover:bg-sky-500/18 hover:text-sky-100"
        >
          <span>{expanded ? 'Ocultar resultados' : 'Ver resultados'}</span>
          {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>
      </div>
    </motion.article>
  );
});

export const PastTournamentsSection = memo(function PastTournamentsSection({
  records,
}: PastTournamentsSectionProps) {
  return (
    <section id="historial" className="perf-section mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
      <div className="mb-8 flex flex-col gap-2 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-display text-xs font-bold tracking-[0.24em] text-orange-400 sm:text-sm">
            HISTORIAL DE CAMPEONES
          </p>
          <h2 className="mt-1 font-display text-3xl font-extrabold tracking-wide text-white sm:text-5xl">
            TORNEOS ANTERIORES
          </h2>
        </div>
        <p className="text-xs text-zinc-400 sm:text-sm">
          Resultados oficiales verificados · Tocá &ldquo;Ver resultados&rdquo; para ver los IDs
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {records.map((record, index) => (
          <PastTournamentCard key={record.id} record={record} index={index} />
        ))}
      </div>
    </section>
  );
});
