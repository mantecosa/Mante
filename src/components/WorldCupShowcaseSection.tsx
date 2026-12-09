import { memo, useState } from 'react';
import { motion } from 'motion/react';
import { SITE_CONFIG } from '../data/demoData';
import { ArenaEmblemSvg } from './BrandIcons';

export const WorldCupShowcaseSection = memo(function WorldCupShowcaseSection() {
  const [bgSrc, setBgSrc] = useState<string>(SITE_CONFIG.worldCupImageUrl);

  return (
    <section
      aria-label="Escenario competitivo Free Fire World Cup"
      className="perf-section relative my-8 overflow-hidden border-y border-white/[0.08] bg-[#07080B] py-20 sm:my-14 sm:py-28"
    >
      <div className="pointer-events-none absolute inset-0">
        <img
          src={bgSrc}
          alt="Escenario competitivo Free Fire World Cup — COMPOSIO FF"
          width={1280}
          height={720}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => {
            if (bgSrc !== SITE_CONFIG.worldCupFallbackUrl) {
              setBgSrc(SITE_CONFIG.worldCupFallbackUrl);
            }
          }}
          className="h-full w-full object-cover object-center opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050507] via-[#050507]/62 to-[#050507]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(56,189,248,0.14),transparent_62%)]" />
      </div>

      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.07]"
        viewBox="0 0 1200 420"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 360 L420 120 L780 120 L1200 360" stroke="#38BDF8" strokeWidth="1" fill="none" />
        <path d="M0 390 L460 150 L740 150 L1200 390" stroke="#F97316" strokeWidth="0.7" fill="none" />
        <line x1="600" y1="20" x2="600" y2="400" stroke="#FFFFFF" strokeWidth="0.5" strokeDasharray="3 8" />
      </svg>

      <div className="relative z-10 mx-auto max-w-4xl px-5 text-center sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center"
        >
          <ArenaEmblemSvg className="h-11 w-11" />
          <p className="mt-4 font-display text-xs font-bold tracking-[0.28em] text-sky-400 sm:text-sm">
            ESCENA COMPETITIVA REGIONAL · FREE FIRE
          </p>
          <h2 className="mt-3 font-display text-4xl font-extrabold leading-[0.98] tracking-wide text-white sm:text-6xl">
            CADA SALA DEFINE UNA NUEVA HISTORIA
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-base">
            Desde la formación de tu escuadra hasta el último cierre de zona, COMPOSIO FF reúne a competidores de toda Latinoamérica bajo reglas transparentes y premios en diamantes verificados.
          </p>
        </motion.div>
      </div>
    </section>
  );
});
