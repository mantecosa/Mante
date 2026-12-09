import { memo, useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { motion } from 'motion/react';
import { SITE_CONFIG } from '../data/demoData';
import { ComposioCrestSvg, VanguardXEmblemSvg } from './BrandIcons';

interface HeroSectionProps {
  isAuthenticated: boolean;
  onPrimaryAction: () => void;
  onScrollToTournaments: () => void;
}

export const HeroSection = memo(function HeroSection({
  isAuthenticated,
  onPrimaryAction,
  onScrollToTournaments,
}: HeroSectionProps) {
  const [imgSrc, setImgSrc] = useState<string>(SITE_CONFIG.heroArenaImageUrl);

  return (
    <section
      id="inicio"
      className="relative flex min-h-[86svh] w-full items-center overflow-hidden bg-[#04070F] pt-24 pb-16 sm:pt-28 sm:pb-20 lg:min-h-[90svh] lg:pt-24"
    >
      {/* Escenario cinematográfico oscuro azul noche y negro profundo */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src={imgSrc}
          alt="Arena competitiva COMPOSIO FF presentada por VanguardX"
          width={1600}
          height={900}
          referrerPolicy="no-referrer"
          fetchPriority="high"
          decoding="async"
          onError={() => {
            if (imgSrc !== SITE_CONFIG.heroLocalFallbackUrl) {
              setImgSrc(SITE_CONFIG.heroLocalFallbackUrl);
            }
          }}
          className="h-full w-full object-cover object-center opacity-65"
        />

        {/* Scrims cinematográficos medidos para lectura impecable y profundidad azul eléctrico */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#04070F]/96 via-[#050B18]/82 to-[#04070F]/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#04070F] via-transparent to-[#04070F]/70" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_76%_42%,rgba(29,122,252,0.22),transparent_56%),radial-gradient(ellipse_at_22%_85%,rgba(249,115,22,0.12),transparent_48%)]" />
      </div>

      {/* Líneas arquitectónicas geométricas discretas */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.07]"
        viewBox="0 0 1440 820"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 700 L420 700 L520 600 L1440 600" stroke="#38BDF8" strokeWidth="1" fill="none" />
        <path d="M980 0 L860 180 L1440 180" stroke="#60A5FA" strokeWidth="1" fill="none" />
      </svg>

      {/* Composición equilibrada de 2 columnas en escritorio / vertical limpia en Android */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Columna izquierda: Identidad institucional, jerarquía esports y acción principal */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="order-2 lg:order-1 lg:col-span-7"
          >
            {/* Texto institucional superior con emblema secundario de VanguardX */}
            <div className="flex items-center gap-3">
              <VanguardXEmblemSvg className="h-8 w-8" />
              <div className="flex items-center gap-2.5 text-xs font-bold tracking-[0.26em] text-sky-300 sm:text-sm">
                <span className="font-display">VANGUARDX PRESENTA</span>
              </div>
            </div>

            {/* Título principal contundente */}
            <h1 className="mt-4 font-display text-[3.5rem] font-extrabold leading-[0.9] tracking-wide text-white sm:text-7xl lg:text-[5.5rem]">
              {SITE_CONFIG.brandName}
            </h1>

            {/* Subtítulo competitivo */}
            <p className="mt-3 font-display text-lg font-bold tracking-[0.26em] text-sky-400 sm:text-xl">
              {SITE_CONFIG.heroSubtitle}
            </p>

            {/* Lema */}
            <p className="mt-4 max-w-xl text-base font-medium leading-relaxed text-white/95 sm:text-xl">
              {SITE_CONFIG.heroTagline}
            </p>

            {/* Descripción institucional clara */}
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-slate-300 sm:text-base">
              {SITE_CONFIG.heroInstitutionalDesc}
            </p>

            {/* Acciones principales */}
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={onPrimaryAction}
                className="group inline-flex min-h-[54px] items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#1D7AFC] via-[#2563EB] to-[#0284C7] px-8 text-sm font-extrabold tracking-wider text-white shadow-[0_14px_34px_-10px_rgba(37,99,235,0.7)] transition-transform duration-200 hover:-translate-y-0.5 hover:brightness-110 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 sm:text-base whitespace-nowrap"
              >
                <span>{isAuthenticated ? 'IR A MI PERFIL' : 'REGISTRARME GRATIS'}</span>
                <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={onScrollToTournaments}
                className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-xl border border-sky-400/25 bg-[#081224]/75 px-6 text-sm font-semibold text-slate-100 transition-colors hover:border-sky-300/50 hover:bg-[#0D1C38]/85 whitespace-nowrap"
              >
                <span>Ver próximos torneos</span>
                <ChevronDown className="h-4 w-4 text-sky-400" />
              </button>
            </div>

            {/* Separador editorial limpio con datos clave del circuito */}
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/[0.1] pt-5 text-xs font-medium text-slate-400">
              <span>Escuadras · 15 de diciembre de 2026</span>
              <span aria-hidden="true" className="text-sky-500/60">
                /
              </span>
              <span>Solitario · 16 de diciembre de 2026</span>
              <span aria-hidden="true" className="text-sky-500/60">
                /
              </span>
              <span className="text-slate-300">Inscripción gratuita</span>
            </div>
          </motion.div>

          {/* Columna derecha: Gran Escudo original de COMPOSIO FF + sello institucional VANGUARDX */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="order-1 flex flex-col items-center justify-center lg:order-2 lg:col-span-5"
          >
            <div className="relative flex w-full max-w-[300px] flex-col items-center justify-center py-4 sm:max-w-[360px] lg:max-w-[400px]">
              {/* Marco geométrico luminoso detrás del escudo */}
              <svg
                className="pointer-events-none absolute inset-0 h-full w-full"
                viewBox="0 0 360 360"
                fill="none"
                aria-hidden="true"
              >
                <polygon
                  points="180,12 326,96 326,264 180,348 34,264 34,96"
                  stroke="rgba(56,189,248,0.22)"
                  strokeWidth="1.2"
                  fill="rgba(7,16,35,0.38)"
                />
                <polygon
                  points="180,32 308,106 308,254 180,328 52,254 52,106"
                  stroke="rgba(148,163,184,0.14)"
                  strokeWidth="1"
                  strokeDasharray="6 6"
                  fill="none"
                />
                {/* Esquinas luminosas */}
                <path d="M164 12 L180 4 L196 12" stroke="#38BDF8" strokeWidth="2" />
                <path d="M164 348 L180 356 L196 348" stroke="#F97316" strokeWidth="2" />
              </svg>

              {/* Gran escudo protagonista de COMPOSIO FF */}
              <ComposioCrestSvg className="relative z-10 h-48 w-44 sm:h-60 sm:w-56 lg:h-68 lg:w-64" />

              {/* Referencia secundaria equilibrada de la organización */}
              <div className="relative z-10 mt-3 flex items-center gap-2 text-[11px] font-semibold tracking-[0.22em] text-slate-300">
                <span className="h-px w-6 bg-sky-400/50" aria-hidden="true" />
                <span className="font-display">ADMINISTRADO POR VANGUARDX</span>
                <span className="h-px w-6 bg-sky-400/50" aria-hidden="true" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
});
