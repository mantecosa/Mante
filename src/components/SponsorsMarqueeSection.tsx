import { memo } from 'react';
import { Sparkles } from 'lucide-react';
import type { SponsorItem } from '../types/domain';
import {
  ArenaEmblemSvg,
  ComposioSvg,
  DiscordSvg,
  InstagramSvg,
  KickSvg,
  TikTokSvg,
  TwitchSvg,
  XSocialSvg,
  YouTubeSvg,
} from './BrandIcons';

interface SponsorsMarqueeSectionProps {
  sponsors: SponsorItem[];
}

function PlatformIcon({ kind }: { kind: SponsorItem['kind'] }) {
  switch (kind) {
    case 'twitch':
      return <TwitchSvg className="h-6 w-6 text-[#9146FF]" />;
    case 'composio':
      return <ComposioSvg className="h-7 w-7" />;
    case 'arena':
      return <ArenaEmblemSvg className="h-7 w-7" />;
    case 'tiktok':
      return <TikTokSvg className="h-6 w-6" />;
    case 'youtube':
      return <YouTubeSvg className="h-6 w-6 text-[#FF2E2E]" />;
    case 'discord':
      return <DiscordSvg className="h-6 w-6 text-[#5865F2]" />;
    case 'instagram':
      return <InstagramSvg className="h-6 w-6" />;
    case 'kick':
      return <KickSvg className="h-5 w-5" />;
    case 'x':
      return <XSocialSvg className="h-5 w-5 text-zinc-100" />;
    case 'partner-slot':
      return <Sparkles className="h-5 w-5 text-sky-400/75" />;
  }
}

function BrandLogo({ item }: { item: SponsorItem }) {
  const inner = (
    <div className="flex shrink-0 items-center gap-3.5 px-6 py-3.5 text-zinc-300 transition-colors duration-200 hover:text-white sm:px-9">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
        <PlatformIcon kind={item.kind} />
      </span>

      <div className="whitespace-nowrap">
        <p className="font-display text-lg font-bold tracking-wider text-zinc-100 sm:text-xl">
          {item.name}
        </p>
        <p className="text-[11px] text-zinc-400">{item.subtitle}</p>
      </div>
    </div>
  );

  if (item.url) {
    return (
      <a
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        className="block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400"
      >
        {inner}
      </a>
    );
  }

  return inner;
}

function MarqueeGroup({
  items,
  isDuplicate = false,
}: {
  items: SponsorItem[];
  isDuplicate?: boolean;
}) {
  return (
    <div
      className="composio-marquee-group"
      aria-hidden={isDuplicate || undefined}
    >
      {items.map((item, idx) => (
        <div
          key={`${item.id}-${isDuplicate ? 'dup' : 'base'}-${idx}`}
          className="flex shrink-0 items-center"
        >
          <BrandLogo item={item} />
          <span aria-hidden="true" className="h-6 w-px shrink-0 bg-white/[0.08]" />
        </div>
      ))}
    </div>
  );
}

export const SponsorsMarqueeSection = memo(function SponsorsMarqueeSection({
  sponsors,
}: SponsorsMarqueeSectionProps) {
  // Dos secuencias idénticas (cada una duplicada internamente) para garantizar flujo continuo sin espacios vacíos
  const groupItems = [...sponsors, ...sponsors];

  return (
    <section
      aria-label="Plataformas y comunidad"
      className="relative overflow-hidden border-y border-white/[0.08] bg-[#08090D] py-7 sm:py-9"
    >
      {/* Luminosidad ambiental discreta mediante radial-gradient (sin blur GPU) */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-[radial-gradient(ellipse_at_50%_0%,rgba(56,189,248,0.12)_0%,rgba(145,70,255,0.08)_45%,transparent_75%)]"
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 pb-3.5 sm:px-8">
        <p className="font-display text-xs font-bold tracking-[0.26em] text-zinc-400 sm:text-sm">
          PLATAFORMAS Y COMUNIDAD
        </p>
      </div>

      {/* Dos pistas sincronizadas con animación CSS continua de derecha a izquierda */}
      <div className="composio-marquee-viewport">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-14 bg-gradient-to-r from-[#08090D] via-[#08090D]/80 to-transparent sm:w-28"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-14 bg-gradient-to-l from-[#08090D] via-[#08090D]/80 to-transparent sm:w-28"
          aria-hidden="true"
        />

        <MarqueeGroup items={groupItems} />
        <MarqueeGroup items={groupItems} isDuplicate />
      </div>
    </section>
  );
});
