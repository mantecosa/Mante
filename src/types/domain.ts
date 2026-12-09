export type AppRouteView = 'home' | 'my-tournaments' | 'squads' | 'profile';

export type TournamentRegistrationStatus =
  | 'Inscripción pendiente'
  | 'Inscripción confirmada'
  | 'Equipo incompleto'
  | 'Equipo completo'
  | 'Torneo iniciado'
  | 'Torneo finalizado';

export interface UpcomingTournament {
  id: string;
  title: string;
  /** Fecha en formato YYYY-MM-DD (zona horaria Argentina UTC-3) */
  dateISO: string;
  /** Hora exacta HH:mm en Argentina o null si aún está pendiente de configuración */
  startTimeArgentina: string | null;
  displayDate: string;
  prizeLabel: string;
  prizeAmount: number;
  modeLabel: string;
  modeKey: 'squad' | 'solo';
  entryLabel: 'GRATUITA';
  accent: 'cyan' | 'azure';
}

export interface PastTournamentRecord {
  id: string;
  date: string;
  mode: 'ESCUADRA' | 'SOLITARIO' | 'DÚO';
  winnerTeamName?: string;
  nationality: 'PERÚ' | 'BOLIVIA';
  countryCode: 'PE' | 'BO';
  prizeLabel: string;
  winnerIds: string[];
}

export interface SponsorItem {
  id: string;
  name: string;
  kind:
    | 'twitch'
    | 'youtube'
    | 'composio'
    | 'arena'
    | 'tiktok'
    | 'discord'
    | 'instagram'
    | 'kick'
    | 'x'
    | 'partner-slot';
  subtitle: string;
  url?: string;
}

/**
 * Datos básicos de identidad provenientes de Google OAuth (solo openid, profile, email).
 * Nunca se solicitan permisos de Gmail ni se almacenan secretos o tokens privados en el navegador.
 */
export interface AuthUser {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  accentColor: string;
}

export interface SquadMember {
  playerId: string;
  name: string;
  country: string;
  avatarUrl?: string;
  accentColor: string;
  role: 'captain' | 'member';
  slotStatus: 'Ocupado';
}

export interface UserSquad {
  id: string;
  tournamentId: string;
  name: string;
  country: string;
  captainId: string;
  /** Código de equipo único por torneo (validado en servidor al conectar backend PHP + JSON) */
  teamCode: string;
  members: SquadMember[];
  maxMembers: 4;
  createdAtLabel: string;
}

export interface SoloRegistration {
  id: string;
  tournamentId: string;
  userId: string;
  playerName: string;
  freeFireId: string;
  country: string;
  status: TournamentRegistrationStatus;
  registeredAtLabel: string;
}

export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isStarted: boolean;
}
