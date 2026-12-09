import { SITE_CONFIG } from '../data/demoData';

/**
 * Logotipo oficial autorizado de Composio.
 * Se renderiza directamente desde la imagen original conservando diseño, proporciones y colores intactos.
 */
export function ArenaEmblemSvg({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <img
      src={SITE_CONFIG.brandLogoUrl}
      alt="Composio"
      width={36}
      height={36}
      decoding="async"
      referrerPolicy="no-referrer"
      draggable={false}
      className={`${className} shrink-0 object-contain`}
    />
  );
}

/**
 * Escudo original de competición COMPOSIO FF.
 * Geometría esports angular de escudo blindado con facetas metálicas, núcleo azul eléctrico y destello competitivo.
 */
export function ComposioCrestSvg({ className = 'h-44 w-44' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 240"
      fill="none"
      className={`${className} shrink-0`}
      role="img"
      aria-label="Escudo oficial de COMPOSIO FF"
    >
      {/* Silueta exterior blindada con corona angular */}
      <path
        d="M110 10L192 38L182 146L110 226L38 146L28 38L110 10Z"
        fill="url(#cff-shield-outer)"
        stroke="url(#cff-shield-rim)"
        strokeWidth="3.5"
        strokeLinejoin="miter"
      />
      {/* Placa interior azul noche */}
      <path
        d="M110 24L178 48L170 140L110 208L50 140L42 48L110 24Z"
        fill="url(#cff-shield-inner)"
        stroke="rgba(56, 189, 248, 0.42)"
        strokeWidth="1.5"
      />
      {/* Facetas diagonales de profundidad */}
      <path d="M110 24L178 48L110 118V24Z" fill="rgba(56, 189, 248, 0.09)" />
      <path d="M110 118L170 140L110 208V118Z" fill="rgba(29, 122, 252, 0.14)" />
      {/* Alas tácticas laterales metálicas */}
      <path
        d="M52 62L92 80L78 96L55 86L52 62Z"
        fill="url(#cff-silver-wing)"
      />
      <path
        d="M168 62L128 80L142 96L165 86L168 62Z"
        fill="url(#cff-silver-wing)"
      />
      {/* Monograma C geométrico blindado */}
      <path
        d="M142 90L110 72L72 94V142L110 164L142 146L131 133L110 145L88 132V104L110 91L131 103L142 90Z"
        fill="url(#cff-monogram-c)"
      />
      {/* Núcleo cristalino azul eléctrico central */}
      <path
        d="M110 102L125 118L110 134L95 118L110 102Z"
        fill="url(#cff-core-crystal)"
        stroke="#E0F2FE"
        strokeWidth="1.2"
      />
      {/* Corona superior naranja-rojo moderado (acento de campeonato) */}
      <path
        d="M110 34L122 48L110 56L98 48L110 34Z"
        fill="url(#cff-apex-flame)"
      />
      {/* Chevron inferior de precisión */}
      <path
        d="M84 170L110 194L136 170L128 164L110 180L92 164L84 170Z"
        fill="url(#cff-silver-wing)"
        opacity="0.9"
      />
      <defs>
        <linearGradient id="cff-shield-outer" x1="28" y1="14" x2="192" y2="220" gradientUnits="userSpaceOnUse">
          <stop stopColor="#132544" />
          <stop offset="0.5" stopColor="#091224" />
          <stop offset="1" stopColor="#040812" />
        </linearGradient>
        <linearGradient id="cff-shield-rim" x1="30" y1="20" x2="190" y2="220" gradientUnits="userSpaceOnUse">
          <stop stopColor="#E2E8F0" />
          <stop offset="0.38" stopColor="#38BDF8" />
          <stop offset="0.72" stopColor="#1D4ED8" />
          <stop offset="1" stopColor="#94A3B8" />
        </linearGradient>
        <linearGradient id="cff-shield-inner" x1="110" y1="24" x2="110" y2="208" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0E1E3C" />
          <stop offset="0.55" stopColor="#071022" />
          <stop offset="1" stopColor="#040812" />
        </linearGradient>
        <linearGradient id="cff-silver-wing" x1="52" y1="62" x2="168" y2="180" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F8FAFC" />
          <stop offset="0.55" stopColor="#94A3B8" />
          <stop offset="1" stopColor="#475569" />
        </linearGradient>
        <linearGradient id="cff-monogram-c" x1="72" y1="74" x2="142" y2="164" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFFFFF" />
          <stop offset="0.52" stopColor="#BAE6FD" />
          <stop offset="1" stopColor="#38BDF8" />
        </linearGradient>
        <linearGradient id="cff-core-crystal" x1="110" y1="102" x2="110" y2="134" gradientUnits="userSpaceOnUse">
          <stop stopColor="#E0F2FE" />
          <stop offset="0.45" stopColor="#38BDF8" />
          <stop offset="1" stopColor="#1D4ED8" />
        </linearGradient>
        <linearGradient id="cff-apex-flame" x1="110" y1="34" x2="110" y2="56" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FB923C" />
          <stop offset="1" stopColor="#DC2626" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/**
 * Emblema institucional original de VANGUARDX.
 * Monolito geométrico V + X de precisión arquitectónica: identidad diferenciada pero coherente con COMPOSIO FF.
 */
export function VanguardXEmblemSvg({ className = 'h-12 w-12' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      className={`${className} shrink-0`}
      role="img"
      aria-label="Emblema oficial de VanguardX"
    >
      {/* Marco octogonal angular oscuro */}
      <path
        d="M34 8H86L112 34V86L86 112H34L8 86V34L34 8Z"
        fill="url(#vx-bg)"
        stroke="url(#vx-border)"
        strokeWidth="3"
      />
      <path
        d="M38 16H82L104 38V82L82 104H38L16 82V38L38 16Z"
        fill="none"
        stroke="rgba(56, 189, 248, 0.28)"
        strokeWidth="1.2"
      />
      {/* Trazo principal V institucional */}
      <path
        d="M28 32H44L60 72L76 32H92L67 90H53L28 32Z"
        fill="url(#vx-silver)"
      />
      {/* Cruce angular X eléctrico integrado en la base */}
      <path
        d="M42 54L60 72L78 54L87 63L69 81L85 95H71L60 85L49 95H35L51 81L33 63L42 54Z"
        fill="url(#vx-electric)"
        opacity="0.92"
      />
      {/* Punta superior carmesí/naranja sutil */}
      <path d="M60 22L66 30H54L60 22Z" fill="#F97316" />
      <defs>
        <linearGradient id="vx-bg" x1="8" y1="8" x2="112" y2="112" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0E1C36" />
          <stop offset="1" stopColor="#040812" />
        </linearGradient>
        <linearGradient id="vx-border" x1="12" y1="12" x2="108" y2="108" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F8FAFC" />
          <stop offset="0.45" stopColor="#38BDF8" />
          <stop offset="1" stopColor="#1E3A8A" />
        </linearGradient>
        <linearGradient id="vx-silver" x1="28" y1="32" x2="92" y2="90" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFFFFF" />
          <stop offset="0.65" stopColor="#CBD5E1" />
          <stop offset="1" stopColor="#64748B" />
        </linearGradient>
        <linearGradient id="vx-electric" x1="35" y1="54" x2="87" y2="95" gradientUnits="userSpaceOnUse">
          <stop stopColor="#7DD3FC" />
          <stop offset="0.5" stopColor="#2563EB" />
          <stop offset="1" stopColor="#1D4ED8" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/** Insignia de campeonato original para la vitrina de Trofeos y Campeonatos */
export function ChampionShieldSvg({ className = 'h-10 w-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 52" fill="none" className={`${className} shrink-0`} aria-hidden="true">
      <path
        d="M24 3L43 11V27C43 38 35 45.5 24 49C13 45.5 5 38 5 27V11L24 3Z"
        fill="url(#champ-shield-bg)"
        stroke="url(#champ-shield-rim)"
        strokeWidth="1.8"
      />
      <path
        d="M24 12L28.5 20.5L37 22L30.5 28.5L32 37L24 32.8L16 37L17.5 28.5L11 22L19.5 20.5L24 12Z"
        fill="url(#champ-star)"
      />
      <defs>
        <linearGradient id="champ-shield-bg" x1="6" y1="4" x2="42" y2="48" gradientUnits="userSpaceOnUse">
          <stop stopColor="#112445" />
          <stop offset="1" stopColor="#060D1C" />
        </linearGradient>
        <linearGradient id="champ-shield-rim" x1="6" y1="4" x2="42" y2="48" gradientUnits="userSpaceOnUse">
          <stop stopColor="#BAE6FD" />
          <stop offset="0.5" stopColor="#2563EB" />
          <stop offset="1" stopColor="#F97316" />
        </linearGradient>
        <linearGradient id="champ-star" x1="24" y1="12" x2="24" y2="37" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFFFFF" />
          <stop offset="0.55" stopColor="#38BDF8" />
          <stop offset="1" stopColor="#1D4ED8" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/**
 * Diamante cristalino azul/turquesa facetado inspirado en los diamantes reales de Free Fire.
 * Con profundidad 3D, facetas celestes y reflejo luminoso.
 */
export function DiamondSvg({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Silueta principal facetada */}
      <path d="M9 5.5H27L33.5 13.5L18 31.5L2.5 13.5L9 5.5Z" fill="url(#ff-diamond-base)" />
      {/* Faceta superior central brillante */}
      <path d="M12.5 5.5H23.5L26 13.5H10L12.5 5.5Z" fill="url(#ff-diamond-crown)" />
      {/* Faceta izquierda celeste luminosa */}
      <path d="M9 5.5L12.5 5.5L10 13.5L2.5 13.5L9 5.5Z" fill="url(#ff-diamond-left)" />
      {/* Faceta derecha azul profundo */}
      <path d="M23.5 5.5L27 5.5L33.5 13.5H26L23.5 5.5Z" fill="url(#ff-diamond-right)" />
      {/* Pabellón central 3D */}
      <path d="M10 13.5H26L18 31.5L10 13.5Z" fill="url(#ff-diamond-center)" />
      {/* Sombra lateral izquierda del pabellón */}
      <path d="M2.5 13.5H10L18 31.5L2.5 13.5Z" fill="url(#ff-diamond-pav-left)" />
      {/* Sombra lateral derecha del pabellón */}
      <path d="M26 13.5H33.5L18 31.5L26 13.5Z" fill="url(#ff-diamond-pav-right)" />
      {/* Aristas cristalinas */}
      <path
        d="M9 5.5H27L33.5 13.5L18 31.5L2.5 13.5L9 5.5Z"
        stroke="rgba(224,242,254,0.85)"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      <path
        d="M2.5 13.5H33.5M12.5 5.5L10 13.5L18 31.5L26 13.5L23.5 5.5"
        stroke="rgba(224,242,254,0.5)"
        strokeWidth="0.9"
      />
      {/* Destello especular */}
      <path
        d="M11.5 8.5L12.6 10.6L14.7 11.7L12.6 12.8L11.5 14.9L10.4 12.8L8.3 11.7L10.4 10.6L11.5 8.5Z"
        fill="#FFFFFF"
        fillOpacity="0.92"
      />
      <defs>
        <linearGradient id="ff-diamond-base" x1="3" y1="5" x2="32" y2="31" gradientUnits="userSpaceOnUse">
          <stop stopColor="#BAE6FD" />
          <stop offset="0.5" stopColor="#22D3EE" />
          <stop offset="1" stopColor="#0284C7" />
        </linearGradient>
        <linearGradient id="ff-diamond-crown" x1="18" y1="5.5" x2="18" y2="13.5" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F0F9FF" />
          <stop offset="1" stopColor="#67E8F9" />
        </linearGradient>
        <linearGradient id="ff-diamond-left" x1="3" y1="6" x2="12" y2="13.5" gradientUnits="userSpaceOnUse">
          <stop stopColor="#E0F2FE" />
          <stop offset="1" stopColor="#38BDF8" />
        </linearGradient>
        <linearGradient id="ff-diamond-right" x1="24" y1="6" x2="33" y2="13.5" gradientUnits="userSpaceOnUse">
          <stop stopColor="#22D3EE" />
          <stop offset="1" stopColor="#0369A1" />
        </linearGradient>
        <linearGradient id="ff-diamond-center" x1="18" y1="13.5" x2="18" y2="31.5" gradientUnits="userSpaceOnUse">
          <stop stopColor="#67E8F9" />
          <stop offset="0.52" stopColor="#0EA5E9" />
          <stop offset="1" stopColor="#0369A1" />
        </linearGradient>
        <linearGradient id="ff-diamond-pav-left" x1="3" y1="13.5" x2="17" y2="31" gradientUnits="userSpaceOnUse">
          <stop stopColor="#38BDF8" />
          <stop offset="1" stopColor="#075985" />
        </linearGradient>
        <linearGradient id="ff-diamond-pav-right" x1="26" y1="13.5" x2="18" y2="31" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0284C7" />
          <stop offset="1" stopColor="#0C4A6E" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/** Logotipo oficial autorizado de Composio sin modificaciones */
export function ComposioSvg({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <img
      src={SITE_CONFIG.brandLogoUrl}
      alt="Composio"
      width={36}
      height={36}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      draggable={false}
      className={`${className} shrink-0 object-contain`}
    />
  );
}

export function TwitchSvg({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M4.265 3 3 6.236v13.223h4.502V22l2.531-2.54h3.938L21 12.429V3H4.265Zm14.906 8.587-3.095 3.095h-4.782L8.76 17.216v-2.534H5.39V4.828h13.78v6.759Zm-3.095-4.22v4.644h-1.688V7.367h1.688Zm-4.501 0v4.644H9.887V7.367h1.688Z" />
    </svg>
  );
}

export function YouTubeSvg({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z" />
    </svg>
  );
}

export function WhatsAppSvg({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.03 2C6.51 2 2.02 6.48 2.02 12c0 1.76.46 3.48 1.34 5L2 22l5.14-1.35A9.95 9.95 0 0 0 12.03 22C17.55 22 22.03 17.52 22.03 12S17.55 2 12.03 2Zm5.82 14.12c-.24.68-1.42 1.3-1.97 1.38-.51.07-1.15.1-1.85-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.6-.37.8-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.6.84 2.06.92 2.21.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.38-.45.51-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.06 1.14 1.01 2.09 1.33 2.39 1.48.3.15.47.12.65-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.35.07.12.07.72-.17 1.4Z" />
    </svg>
  );
}

export function DiscordSvg({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028ZM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418Zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418Z" />
    </svg>
  );
}

export function TikTokSvg({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48Z"
        fill="#25F4EE"
        transform="translate(-0.75 -0.45)"
        fillOpacity="0.85"
      />
      <path
        d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48Z"
        fill="#FE2C55"
        transform="translate(0.75 0.45)"
        fillOpacity="0.85"
      />
      <path
        d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function InstagramSvg({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="2.2" y="2.2" width="19.6" height="19.6" rx="5.6" stroke="url(#ig-brand-grad)" strokeWidth="2.1" />
      <circle cx="12" cy="12" r="4.5" stroke="url(#ig-brand-grad)" strokeWidth="2.1" />
      <circle cx="17.5" cy="6.6" r="1.25" fill="#F472B6" />
      <defs>
        <linearGradient id="ig-brand-grad" x1="3" y1="21" x2="21" y2="3" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FACC15" />
          <stop offset="0.45" stopColor="#F97316" />
          <stop offset="0.75" stopColor="#EC4899" />
          <stop offset="1" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function KickSvg({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M4 3h5.5v6.2h2.2V6.1h2.7V3H20v6.2h-2.7v2.4h-2.1v.8h2.1v2.4H20V21h-5.6v-3.1h-2.7v-3.1H9.5V21H4V3Z"
        fill="#53FC18"
      />
    </svg>
  );
}

export function XSocialSvg({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
    </svg>
  );
}

export function GoogleColorSvg({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.44a5.5 5.5 0 0 1-2.39 3.61v3h3.87c2.26-2.08 3.57-5.15 3.57-8.64Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.96-1.07 7.95-2.91l-3.87-3c-1.07.72-2.44 1.14-4.08 1.14-3.14 0-5.8-2.12-6.75-4.97H1.25v3.1A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.25 14.26A7.2 7.2 0 0 1 4.87 12c0-.79.14-1.55.38-2.26V6.64H1.25A12 12 0 0 0 0 12c0 1.94.46 3.77 1.25 5.36l4-3.1Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.77c1.76 0 3.35.61 4.6 1.8l3.45-3.45C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.25 6.64l4 3.1C6.2 6.89 8.86 4.77 12 4.77Z"
      />
    </svg>
  );
}

export function GmailSvg({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#4285F4"
        d="M2.5 19.5h3.25v-7.88L1.1 8.13v9.97c0 .77.63 1.4 1.4 1.4Z"
      />
      <path
        fill="#34A853"
        d="M18.25 19.5h3.25c.77 0 1.4-.63 1.4-1.4V8.13l-4.65 3.49v7.88Z"
      />
      <path
        fill="#FBBC04"
        d="M18.25 6.4v5.22l4.65-3.49V6.27c0-1.73-1.97-2.72-3.36-1.68l-1.29.97v.84Z"
      />
      <path
        fill="#EA4335"
        d="M5.75 11.62V6.4L12 11.09 18.25 6.4v5.22L12 16.31l-6.25-4.69Z"
      />
      <path
        fill="#C5221F"
        d="M1.1 6.27v1.86l4.65 3.49V6.4l-1.29-.97C3.07 4.39 1.1 5.38 1.1 7.11v-.84Z"
      />
    </svg>
  );
}

export function OutlookSvg({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="8.5" y="3.5" width="13" height="17" rx="1.6" fill="#0364B8" />
      <path d="M8.5 7.5 15 11.75 21.5 7.5V19c0 .83-.67 1.5-1.5 1.5H10c-.83 0-1.5-.67-1.5-1.5V7.5Z" fill="#28A8EA" />
      <path d="M21.5 7.5 15 11.75 8.5 7.5V5c0-.83.67-1.5 1.5-1.5h10c.83 0 1.5.67 1.5 1.5v2.5Z" fill="#50D9FF" />
      <rect x="2.2" y="6.2" width="11.2" height="11.6" rx="1.8" fill="#0078D4" />
      <ellipse cx="7.8" cy="12" rx="3.1" ry="3.6" fill="none" stroke="#FFFFFF" strokeWidth="1.75" />
    </svg>
  );
}

export function CountryFlagSvg({
  code,
  className = 'h-4 w-6 rounded-[3px]',
}: {
  code: 'PE' | 'BO';
  className?: string;
}) {
  if (code === 'PE') {
    return (
      <svg viewBox="0 0 24 16" className={className} role="img" aria-label="Bandera de Perú">
        <rect width="8" height="16" x="0" fill="#D91023" />
        <rect width="8" height="16" x="8" fill="#FFFFFF" />
        <rect width="8" height="16" x="16" fill="#D91023" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 16" className={className} role="img" aria-label="Bandera de Bolivia">
      <rect width="24" height="5.34" y="0" fill="#D52B1E" />
      <rect width="24" height="5.34" y="5.33" fill="#F9E300" />
      <rect width="24" height="5.34" y="10.66" fill="#007934" />
    </svg>
  );
}
