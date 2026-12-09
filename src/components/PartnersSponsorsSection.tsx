import { memo } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { VanguardXEmblemSvg } from './BrandIcons';

interface PartnersSponsorsSectionProps {
  onOpenHelpCenter: () => void;
}

interface ExternalPartner {
  id: string;
  name: string;
  role: string;
  logoUrl?: string;
  href?: string;
}

// Estructura preparada internamente para incorporar patrocinadores reales en el futuro.
// Mientras esté vacía, no se renderizan tarjetas ni espacios vacíos.
const EXTERNAL_PARTNERS: ExternalPartner[] = [];

export const PartnersSponsorsSection = memo(function PartnersSponsorsSection({
  onOpenHelpCenter,
}: PartnersSponsorsSectionProps) {
  const hasExternalPartners = EXTERNAL_PARTNERS.length > 0;

  return (
    <section
      id="partners"
      aria-labelledby="partners-sponsors-heading"
      className="perf-section relative border-y border-sky-400/[0.1] bg-[#050A15] py-16 sm:py-22"
    >
      {/* Fondo ambiental azul eléctrico ligero (sin blur GPU) */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(37,99,235,0.14),transparent_58%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-8">
        {/* Cabecera editorial centrada y equilibrada */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-display text-xs font-bold tracking-[0.26em] text-sky-400 sm:text-sm">
            ECOSISTEMA COMPETITIVO · COMPOSIO FF
          </p>
          <h2
            id="partners-sponsors-heading"
            className="mt-1.5 font-display text-3xl font-extrabold tracking-wide text-white sm:text-5xl"
          >
            PARTNERS &amp; SPONSORS
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
            Construimos una experiencia competitiva junto a marcas y organizaciones que comparten
            nuestra visión.
          </p>
        </div>

        {/* Panel institucional destacado y centrado: VANGUARDX como ORGANIZACIÓN RESPONSABLE */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
          className="esports-frame mx-auto mt-10 max-w-4xl overflow-hidden rounded-2xl p-6 sm:p-9"
        >
          {/* Marco luminoso geométrico superior y esquinas */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-sky-400 to-transparent" />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 h-5 w-5 border-l-2 border-t-2 border-sky-400/80"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-0 h-5 w-5 border-r-2 border-t-2 border-sky-400/80"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 h-5 w-5 border-b-2 border-l-2 border-sky-400/40"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 right-0 h-5 w-5 border-b-2 border-r-2 border-sky-400/40"
          />

          <div className="flex flex-col items-center justify-between gap-7 text-center md:flex-row md:text-left">
            <div className="flex flex-col items-center gap-5 sm:flex-row">
              <VanguardXEmblemSvg className="h-18 w-18 sm:h-20 sm:w-20" />
              <div>
                <p className="font-display text-xs font-bold tracking-[0.26em] text-sky-400">
                  ORGANIZACIÓN RESPONSABLE
                </p>
                <h3 className="mt-1 font-display text-4xl font-extrabold tracking-widest text-white sm:text-5xl">
                  VANGUARDX
                </h3>
                <p className="mt-1.5 max-w-lg text-sm leading-relaxed text-slate-300">
                  Entidad desarrolladora y administradora de COMPOSIO FF, a cargo de la operación
                  técnica, el reglamento y la dirección oficial de cada competición.
                </p>
              </div>
            </div>

            <div className="flex shrink-0 flex-col items-center gap-3 md:items-end">
              <div className="text-center md:text-right">
                <p className="font-display text-xs font-bold tracking-[0.22em] text-slate-400">
                  DIRECCIÓN Y GESTIÓN
                </p>
                <p className="mt-0.5 font-mono-num text-sm font-semibold text-sky-300">
                  PLATAFORMA INDEPENDIENTE
                </p>
              </div>

              <button
                type="button"
                onClick={onOpenHelpCenter}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-sky-400/30 bg-[#0A162E] px-5 text-xs font-bold tracking-wider text-sky-200 transition-colors hover:border-sky-300/60 hover:bg-[#102347] hover:text-white whitespace-nowrap"
              >
                <span>CONSULTAR ALIANZAS</span>
                <ArrowUpRight className="h-4 w-4 text-sky-400" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Contenedor dinámico para futuros patrocinadores reales asignados */}
        {hasExternalPartners && (
          <div className="mx-auto mt-6 grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {EXTERNAL_PARTNERS.map((partner) => (
              <div
                key={partner.id}
                className="relative flex min-h-[140px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-sky-400/[0.16] bg-[#071022]/90 px-5 py-6 text-center"
              >
                {partner.logoUrl ? (
                  <img
                    src={partner.logoUrl}
                    alt={partner.name}
                    loading="lazy"
                    decoding="async"
                    className="max-h-12 max-w-[140px] object-contain"
                  />
                ) : (
                  <p className="font-display text-xl font-extrabold tracking-widest text-white">
                    {partner.name}
                  </p>
                )}
                <p className="mt-2 text-xs font-medium tracking-wider text-sky-300">
                  {partner.role}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
});
