import { memo } from 'react';
import { Bell, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';
import { SITE_CONFIG } from '../data/demoData';
import { TwitchSvg } from './BrandIcons';

interface LiveBroadcastSectionProps {
  onOpenChannelInfo: (platform: 'Twitch') => void;
}

export const LiveBroadcastSection = memo(function LiveBroadcastSection({
  onOpenChannelInfo,
}: LiveBroadcastSectionProps) {
  const hasTwitchUrl = SITE_CONFIG.twitchChannelUrl.length > 0;

  return (
    <section id="en-vivo" className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="relative overflow-hidden rounded-[28px] border border-white/[0.11] bg-[#0B0C12] px-6 py-9 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.85)] sm:px-10 sm:py-12"
      >
        {/* Iluminación ambiental ligera mediante radial-gradient (sin blur GPU) */}
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_6%_50%,rgba(145,70,255,0.22),transparent_48%),radial-gradient(circle_at_94%_12%,rgba(56,189,248,0.12),transparent_42%)]"
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#9146FF]/50 to-transparent" />

        {/* Ondas SVG sutiles */}
        <svg
          className="pointer-events-none absolute right-6 top-1/2 hidden h-56 w-56 -translate-y-1/2 text-white/[0.045] lg:block"
          viewBox="0 0 220 220"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="110" cy="110" r="98" stroke="currentColor" strokeWidth="1" />
          <circle cx="110" cy="110" r="68" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" />
          <circle cx="110" cy="110" r="38" stroke="currentColor" strokeWidth="1" />
        </svg>

        <div className="relative z-10 flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            {/* Encabezado honesto (no simula que el evento ya está en directo) */}
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold tracking-wider text-[#C4A6FF]">
              <span className="inline-flex items-center gap-2">
                <TwitchSvg className="h-4 w-4 text-[#9146FF]" />
                <span>CANAL OFICIAL EN TWITCH</span>
              </span>
              <span aria-hidden="true" className="text-zinc-600">
                ·
              </span>
              <span className="inline-flex items-center gap-1.5 text-zinc-400">
                <Bell className="h-3.5 w-3.5 text-zinc-400" />
                <span>Próxima emisión programada</span>
              </span>
            </div>

            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-wide text-white sm:text-5xl">
              VIVÍ LA COMPETENCIA EN DIRECTO
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
              El evento será transmitido en vivo por Twitch. ¡Activa las notificaciones y no te pierdas la competencia!
            </p>
          </div>

          <div className="flex shrink-0 flex-col items-start gap-2 sm:items-end">
            {hasTwitchUrl ? (
              <a
                href={SITE_CONFIG.twitchChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] w-full items-center justify-center gap-3 rounded-2xl bg-[#9146FF] px-7 text-sm font-extrabold tracking-wider text-white shadow-[0_14px_34px_-10px_rgba(145,70,255,0.6)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#7D2EFF] sm:w-auto whitespace-nowrap"
              >
                <TwitchSvg className="h-5 w-5" />
                <span>VER TRANSMISIÓN</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            ) : (
              <button
                type="button"
                onClick={() => onOpenChannelInfo('Twitch')}
                className="inline-flex min-h-[52px] w-full items-center justify-center gap-3 rounded-2xl bg-[#9146FF] px-7 text-sm font-extrabold tracking-wider text-white shadow-[0_14px_34px_-10px_rgba(145,70,255,0.6)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#7D2EFF] sm:w-auto whitespace-nowrap"
              >
                <TwitchSvg className="h-5 w-5" />
                <span>VER TRANSMISIÓN</span>
              </button>
            )}
            <p className="text-xs text-zinc-500">
              {hasTwitchUrl
                ? 'Accedé al canal aunque la sala esté offline'
                : 'URL del canal configurable en VITE_TWITCH_URL'}
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
});
