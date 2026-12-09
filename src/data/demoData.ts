import type {
  AuthUser,
  PastTournamentRecord,
  SponsorItem,
  UpcomingTournament,
  UserSquad,
} from '../types/domain';

/**
 * Configuración centralizada y datos de demostración de COMPOSIO FF.
 * Preparado para conectarse posteriormente al backend PHP con almacenamiento JSON.
 */

const DEFAULT_TWITCH_URL =
  'https://m.twitch.tv/?desktop-redirect=true&gad_campaignid=24594677727&gad_source=1&gbraid=0AAAABFHkGeI4-jp-4UDzNtCpykZuwr-x-&gclid=CjwKCAiA8t7YBhB2EiwAzCSaBKNodegW2dS975ntq1dQYhatHi1_n76LdlSuQmBF9UWT_gpSh3KJ9BoCvLAQAvD_BwE';

const OFFICIAL_COMPOSIO_LOGO_URL =
  'https://images.seeklogo.com/logo-png/68/1/composio-logo-png_seeklogo-689243.png';

const DEFAULT_YOUTUBE_URL = 'https://www.youtube.com/';

const rawTwitchUrl = (import.meta.env.VITE_TWITCH_URL as string | undefined)?.trim() ?? '';
const rawYoutubeUrl = (import.meta.env.VITE_YOUTUBE_URL as string | undefined)?.trim() ?? '';
const rawBrandLogoUrl = (import.meta.env.VITE_BRAND_LOGO_URL as string | undefined)?.trim() ?? '';

export const SITE_CONFIG = {
  brandName: 'COMPOSIO FF',
  organizationName: 'VANGUARDX',
  brandLogoUrl: rawBrandLogoUrl || OFFICIAL_COMPOSIO_LOGO_URL,
  heroSubtitle: 'TORNEOS COMPETITIVOS',
  heroTagline: 'Demuestra tu habilidad. Forma tu equipo. Conquista la arena.',
  heroInstitutionalDesc:
    'Una plataforma independiente de torneos de Free Fire, desarrollada y administrada por VanguardX.',
  /** Escenario cinematográfico oscuro azul profundo para el HERO principal */
  heroArenaImageUrl: '/src/assets/images/hero_esports_arena_1796837102112.jpg',
  /** Trofeos tridimensionales originales de los campeonatos */
  trophySquadImageUrl: '/src/assets/images/trophy_squad_cup_1796837102754.jpg',
  trophySoloImageUrl: '/src/assets/images/trophy_solo_crown_1796837103169.jpg',
  /** Fondo arquitectónico institucional de VanguardX */
  vanguardxHqImageUrl: '/src/assets/images/vanguardx_hq_backdrop_1796837104529.jpg',
  /** Imagen oficial temática de Naruto de Free Fire conservada para respaldo y reglamento */
  heroNarutoImageUrl:
    'https://cdn.wildflamestudio.com/common/web_event/official2.ff.garena.all/20269/6b0b45e2727f6314d49d4d50a9028c8f.jpg',
  heroLocalFallbackUrl: '/src/assets/images/hero_arena_ff_1796750537650.jpg',
  /** Imagen oficial Free Fire World Cup para los dos cuadros de torneos */
  worldCupImageUrl:
    'https://cdn.wildflamestudio.com/common/web_event/official2/dist/client/img/home_esports_bg_m.658d754.jpeg',
  worldCupFallbackUrl: '/src/assets/images/hero_arena_ff_1796750537650.jpg',
  defaultAvatarUrl: '/src/assets/images/avatar_player_pro_1796750541275.jpg',
  /** Enlace oficial de Twitch solicitado */
  twitchChannelUrl: rawTwitchUrl || DEFAULT_TWITCH_URL,
  /** Página principal oficial de YouTube */
  youtubeChannelUrl: rawYoutubeUrl || DEFAULT_YOUTUBE_URL,
  timezoneLabel: 'Hora de Argentina (ART · UTC-3)',
} as const;

export const LATAM_COUNTRIES = [
  'Argentina',
  'Bolivia',
  'Brasil',
  'Chile',
  'Colombia',
  'Costa Rica',
  'Ecuador',
  'El Salvador',
  'Guatemala',
  'Honduras',
  'México',
  'Nicaragua',
  'Panamá',
  'Paraguay',
  'Perú',
  'República Dominicana',
  'Uruguay',
  'Venezuela',
] as const;

export function normalizeTeamCode(rawCode: string): string {
  return rawCode.trim().toUpperCase().replace(/\s+/g, '');
}

export const UPCOMING_TOURNAMENTS: UpcomingTournament[] = [
  {
    id: 'composio-ff-squads-2026-12-15',
    title: 'TORNEO ESCUADRAS',
    dateISO: '2026-12-15',
    // Horario pendiente de configuración administrativa (no se inventa horario)
    startTimeArgentina: null,
    displayDate: '15 de diciembre de 2026',
    prizeLabel: '20.000 DIAMANTES',
    prizeAmount: 20000,
    modeLabel: '4 JUGADORES',
    modeKey: 'squad',
    entryLabel: 'GRATUITA',
    accent: 'cyan',
  },
  {
    id: 'composio-ff-solo-2026-12-16',
    title: 'TORNEO SOLITARIO',
    dateISO: '2026-12-16',
    // Horario pendiente de configuración administrativa (no se inventa horario)
    startTimeArgentina: null,
    displayDate: '16 de diciembre de 2026',
    prizeLabel: '10.000 DIAMANTES',
    prizeAmount: 10000,
    modeLabel: 'SOLO',
    modeKey: 'solo',
    entryLabel: 'GRATUITA',
    accent: 'azure',
  },
];

/** Historial exacto proporcionado para "TORNEOS ANTERIORES" */
export const PAST_TOURNAMENTS: PastTournamentRecord[] = [
  {
    id: 'past-01',
    date: '12/11/2026',
    mode: 'ESCUADRA',
    winnerTeamName: 'MK7',
    nationality: 'PERÚ',
    countryCode: 'PE',
    prizeLabel: '20.000 DIAMANTES',
    winnerIds: ['11881865314', '10863668518', '185677147', '929665895'],
  },
  {
    id: 'past-02',
    date: '16/11/2026',
    mode: 'SOLITARIO',
    nationality: 'PERÚ',
    countryCode: 'PE',
    prizeLabel: '10.000 DIAMANTES',
    winnerIds: ['1635898952'],
  },
  {
    id: 'past-03',
    date: '09/11/2026',
    mode: 'DÚO',
    winnerTeamName: '27KILATES',
    nationality: 'BOLIVIA',
    countryCode: 'BO',
    prizeLabel: '10.000 DIAMANTES',
    winnerIds: ['1392200752', '548207747'],
  },
];

/**
 * Configuración centralizada de la franja "PLATAFORMAS Y COMUNIDAD".
 */
export const SPONSORS_LIST: SponsorItem[] = [
  {
    id: 'plat-twitch',
    name: 'Twitch',
    kind: 'twitch',
    subtitle: 'Transmisiones en vivo',
    url: SITE_CONFIG.twitchChannelUrl,
  },
  {
    id: 'plat-composio',
    name: 'Composio',
    kind: 'composio',
    subtitle: 'Plataforma tecnológica',
  },
  {
    id: 'plat-composio-ff',
    name: 'COMPOSIO FF',
    kind: 'arena',
    subtitle: 'Torneos competitivos',
  },
  {
    id: 'plat-tiktok',
    name: 'TikTok',
    kind: 'tiktok',
    subtitle: 'Clips y jugadas',
  },
  {
    id: 'plat-youtube',
    name: 'YouTube',
    kind: 'youtube',
    subtitle: 'Resúmenes y torneos',
    url: SITE_CONFIG.youtubeChannelUrl,
  },
  {
    id: 'plat-discord',
    name: 'Discord',
    kind: 'discord',
    subtitle: 'Comunidad y escuadras',
  },
  {
    id: 'plat-instagram',
    name: 'Instagram',
    kind: 'instagram',
    subtitle: 'Novedades y resultados',
  },
];

export const DEMO_GOOGLE_USER: AuthUser = {
  id: 'usr-demo-01',
  name: 'Kael Vargas',
  email: 'kael.vargas@gmail.com',
  avatarUrl: SITE_CONFIG.defaultAvatarUrl,
  accentColor: '#38BDF8',
};

/**
 * Escuadras de demostración para probar la Opción A ("Ya tengo un código de equipo")
 * y la validación de límite de 4 integrantes / unicidad del código por torneo.
 * - Código disponible (2/4): FURIA26 (Furia Sur)
 * - Código completo (4/4): MK7PERU (MK7)
 */
export const DEMO_EXISTING_SQUADS: UserSquad[] = [
  {
    id: 'sq-demo-furia',
    tournamentId: 'composio-ff-squads-2026-12-15',
    name: 'Furia Sur',
    country: 'Argentina',
    captainId: 'usr-furia-1',
    teamCode: 'FURIA26',
    maxMembers: 4,
    createdAtLabel: 'Hoy',
    members: [
      {
        playerId: 'usr-furia-1',
        name: 'SombraARG',
        country: 'Argentina',
        accentColor: '#F97316',
        role: 'captain',
        slotStatus: 'Ocupado',
      },
      {
        playerId: 'usr-furia-2',
        name: 'NicoRush',
        country: 'Uruguay',
        accentColor: '#38BDF8',
        role: 'member',
        slotStatus: 'Ocupado',
      },
    ],
  },
  {
    id: 'sq-demo-mk7',
    tournamentId: 'composio-ff-squads-2026-12-15',
    name: 'MK7',
    country: 'Perú',
    captainId: 'usr-mk7-1',
    teamCode: 'MK7PERU',
    maxMembers: 4,
    createdAtLabel: 'Ayer',
    members: [
      {
        playerId: 'usr-mk7-1',
        name: 'MK7 Capitán',
        country: 'Perú',
        accentColor: '#38BDF8',
        role: 'captain',
        slotStatus: 'Ocupado',
      },
      {
        playerId: 'usr-mk7-2',
        name: 'MK7 Rush',
        country: 'Perú',
        accentColor: '#F97316',
        role: 'member',
        slotStatus: 'Ocupado',
      },
      {
        playerId: 'usr-mk7-3',
        name: 'MK7 Sniper',
        country: 'Perú',
        accentColor: '#EF4444',
        role: 'member',
        slotStatus: 'Ocupado',
      },
      {
        playerId: 'usr-mk7-4',
        name: 'MK7 Support',
        country: 'Perú',
        accentColor: '#10B981',
        role: 'member',
        slotStatus: 'Ocupado',
      },
    ],
  },
];

export const DEMO_SIMULATED_TEAMMATES = [
  {
    playerId: 'demo-mate-2',
    name: 'MateoRUSH',
    country: 'Argentina',
    accentColor: '#38BDF8',
  },
  {
    playerId: 'demo-mate-3',
    name: 'ValenSniper',
    country: 'Chile',
    accentColor: '#F97316',
  },
  {
    playerId: 'demo-mate-4',
    name: 'ThiagoClutch',
    country: 'Perú',
    accentColor: '#10B981',
  },
];
