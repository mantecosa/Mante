import { useState } from 'react';
import { Crosshair } from 'lucide-react';
import { getInitials } from '../utils/format';

interface MediaBannerProps {
  src: string;
  alt: string;
  titleFallback?: string;
  className?: string;
}

export function MediaBanner({ src, alt, titleFallback, className = '' }: MediaBannerProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#1B1614] via-[#121318] to-[#0B0B0E] ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(249,115,22,0.18),transparent_55%)]" />
        <Crosshair className="h-7 w-7 text-orange-500/60" />
        {titleFallback ? (
          <span className="mt-2 px-4 text-center font-display text-sm font-semibold tracking-wide text-zinc-400">
            {titleFallback}
          </span>
        ) : null}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

interface PlayerAvatarProps {
  name: string;
  avatarUrl?: string;
  accentColor?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<PlayerAvatarProps['size']>, string> = {
  sm: 'h-8 w-8 text-xs',
  md: 'h-10 w-10 text-xs',
  lg: 'h-14 w-14 text-base',
  xl: 'h-20 w-20 text-xl',
};

export function PlayerAvatar({
  name,
  avatarUrl,
  accentColor = '#F97316',
  size = 'md',
  className = '',
}: PlayerAvatarProps) {
  const [hasError, setHasError] = useState(false);

  if (avatarUrl && !hasError) {
    return (
      <img
        src={avatarUrl}
        alt={`Avatar de ${name}`}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`${SIZE_CLASSES[size]} shrink-0 rounded-xl border border-white/10 object-cover ${className}`}
      />
    );
  }

  return (
    <div
      aria-label={`Avatar de ${name}`}
      className={`${SIZE_CLASSES[size]} flex shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#1B1D24] font-display font-bold tracking-wide text-zinc-100 ${className}`}
      style={{
        boxShadow: `inset 0 0 0 1px ${accentColor}33`,
      }}
    >
      <span style={{ color: accentColor }}>{getInitials(name)}</span>
    </div>
  );
}
