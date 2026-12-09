import { memo } from 'react';
import { SITE_CONFIG } from '../data/demoData';
import { ArenaEmblemSvg, TwitchSvg, YouTubeSvg } from './BrandIcons';

export type FooterInfoTopic = 'Twitch' | 'YouTube' | 'Reglamento' | 'Términos y condiciones';

interface FooterProps {
  onOpenInfo: (topic: FooterInfoTopic) => void;
  onOpenHelpCenter: () => void;
}

export const Footer = memo(function Footer({ onOpenInfo, onOpenHelpCenter }: FooterProps) {
  const hasTwitch = SITE_CONFIG.twitchChannelUrl.length > 0;
  const hasYouTube = SITE_CONFIG.youtubeChannelUrl.length > 0;

  return (
    <footer className="border-t border-sky-400/[0.12] bg-[#04070F] pb-24 pt-12 md:pb-12">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          {/* Logo COMPOSIO FF */}
          <div className="flex items-center gap-3">
            <ArenaEmblemSvg className="h-8 w-8" />
            <div>
              <p className="font-display text-2xl font-extrabold tracking-wider text-white">
                {SITE_CONFIG.brandName}
              </p>
              <p className="text-xs text-slate-400">
                Torneos competitivos de Free Fire · Presentado por VanguardX
              </p>
            </div>
          </div>

          {/* Enlaces sociales y legales */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-medium text-slate-400">
            {hasTwitch ? (
              <a
                href={SITE_CONFIG.twitchChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
              >
                <TwitchSvg className="h-4 w-4 text-[#9146FF]" />
                <span>Twitch</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={() => onOpenInfo('Twitch')}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
              >
                <TwitchSvg className="h-4 w-4 text-[#9146FF]" />
                <span>Twitch</span>
              </button>
            )}

            {hasYouTube ? (
              <a
                href={SITE_CONFIG.youtubeChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
              >
                <YouTubeSvg className="h-4 w-4 text-[#FF2E2E]" />
                <span>YouTube</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={() => onOpenInfo('YouTube')}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
              >
                <YouTubeSvg className="h-4 w-4 text-[#FF2E2E]" />
                <span>YouTube</span>
              </button>
            )}

            <button
              type="button"
              onClick={onOpenHelpCenter}
              className="font-semibold text-sky-300 transition-colors hover:text-sky-200"
            >
              Centro de ayuda
            </button>
            <button
              type="button"
              onClick={() => onOpenInfo('Reglamento')}
              className="transition-colors hover:text-white"
            >
              Reglamento
            </button>
            <button
              type="button"
              onClick={() => onOpenInfo('Términos y condiciones')}
              className="transition-colors hover:text-white"
            >
              Términos y condiciones
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-white/[0.06] pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 COMPOSIO FF · Desarrollado y administrado por VanguardX.</p>
          <p>Plataforma independiente de torneos competitivos de Free Fire.</p>
        </div>
      </div>
    </footer>
  );
});
