import { memo } from 'react';
import { motion } from 'motion/react';
import { SITE_CONFIG } from '../data/demoData';
import { ComposioCrestSvg, VanguardXEmblemSvg } from './BrandIcons';

const INSTITUTIONAL_PILLARS = [
  {
    index: '01',
    title: 'Desarrollo de plataforma',
    description:
      'Diseño, arquitectura y evolución continua del ecosistema web de COMPOSIO FF para móviles Android y escritorio.',
  },
  {
    index: '02',
    title: 'Administración de torneos',
    description:
      'Gestión del calendario competitivo, validaciones de escuadras, control de reglamento y publicación de resultados.',
  },
  {
    index: '03',
    title: 'Operación independiente',
    description:
      'Organización autónoma enfocada en ofrecer torneos competitivos de Free Fire ordenados para jugadores de Latinoamérica.',
  },
] as const;

export const VanguardXSection = memo(function VanguardXSection() {
  return (
    <section
      id="vanguardx"
      aria-labelledby="vanguardx-heading"
      className="perf-section relative overflow-hidden border-y border-sky-400/[0.12] bg-[#040812] py-20 sm:py-26"
    >
      {/* Fondo arquitectónico institucional */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src={SITE_CONFIG.vanguardxHqImageUrl}
          alt="Sede institucional de VanguardX — organización detrás de COMPOSIO FF"
          width={1600}
          height={900}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center opacity-28"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#04070F]/96 via-[#050B18]/86 to-[#04070F]/92" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#04070F] via-transparent to-[#04070F]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_78%_50%,rgba(29,122,252,0.18),transparent_58%)]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12"
        >
          {/* Relato institucional */}
          <div className="lg:col-span-7">
            <p className="font-display text-xs font-bold tracking-[0.28em] text-sky-400 sm:text-sm">
              ORGANIZACIÓN RESPONSABLE · VANGUARDX
            </p>
            <h2
              id="vanguardx-heading"
              className="mt-2 font-display text-4xl font-extrabold tracking-wide text-white sm:text-6xl"
            >
              DETRÁS DE COMPOSIO FF
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              VanguardX es la organización responsable del desarrollo, administración y
              funcionamiento de COMPOSIO FF, una plataforma independiente creada para organizar
              torneos competitivos de Free Fire.
            </p>

            {/* Tres pilares editoriales limpios sin tarjetas anidadas */}
            <div className="mt-9 grid grid-cols-1 gap-6 border-t border-white/[0.1] pt-7 sm:grid-cols-3">
              {INSTITUTIONAL_PILLARS.map((pillar) => (
                <div key={pillar.index}>
                  <p className="font-mono-num text-xs font-bold tracking-[0.2em] text-sky-400">
                    {pillar.index}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-bold tracking-wide text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400 sm:text-sm">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Presentación de emblemas institucionales (VANGUARDX + COMPOSIO FF) */}
          <div className="flex justify-center lg:col-span-5">
            <div className="esports-frame flex w-full max-w-sm flex-col items-center rounded-3xl px-7 py-9 text-center">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-sky-400 to-transparent" />

              <VanguardXEmblemSvg className="h-24 w-24 sm:h-28 sm:w-28" />

              <p className="mt-5 font-display text-3xl font-extrabold tracking-[0.2em] text-white">
                VANGUARDX
              </p>
              <p className="mt-1 text-xs font-semibold tracking-[0.2em] text-sky-300">
                DESARROLLO Y ADMINISTRACIÓN
              </p>

              <div className="my-6 h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent" />

              <div className="flex items-center gap-3">
                <ComposioCrestSvg className="h-11 w-10" />
                <div className="text-left">
                  <p className="font-display text-lg font-extrabold tracking-wider text-white">
                    COMPOSIO FF
                  </p>
                  <p className="text-[11px] text-slate-400">
                    Plataforma independiente de torneos
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
});
