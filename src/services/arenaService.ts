import {
  DEMO_EXISTING_SQUADS,
  DEMO_GOOGLE_USER,
  normalizeTeamCode,
  PAST_TOURNAMENTS,
  SPONSORS_LIST,
  UPCOMING_TOURNAMENTS,
} from '../data/demoData';
import type {
  AuthUser,
  PastTournamentRecord,
  SponsorItem,
  UpcomingTournament,
  UserSquad,
} from '../types/domain';
import { apiClientConfig } from './apiClient';

/**
 * Capa de servicios de COMPOSIO FF preparada para conectar posteriormente
 * el backend en PHP con almacenamiento JSON.
 *
 * Operaciones reservadas para el futuro backend PHP:
 * - Autenticación Google OAuth (solo identidad básica: openid, profile, email; sin acceso a Gmail).
 * - Creación de escuadras con verificación en servidor de código de equipo único por torneo.
 * - Verificación en servidor del código de equipo, límite estricto de 4 jugadores y 1 escuadra por jugador.
 * - Registro persistente de inscripciones en Escuadras y Solitario en archivos JSON protegidos del servidor.
 */

export interface HomeBundle {
  upcomingTournaments: UpcomingTournament[];
  pastTournaments: PastTournamentRecord[];
  sponsors: SponsorItem[];
  existingSquads: UserSquad[];
}

export async function fetchHomeBundle(): Promise<HomeBundle> {
  return {
    upcomingTournaments: structuredClone(UPCOMING_TOURNAMENTS),
    pastTournaments: structuredClone(PAST_TOURNAMENTS),
    sponsors: structuredClone(SPONSORS_LIST),
    existingSquads: structuredClone(DEMO_EXISTING_SQUADS),
  };
}

export async function signInWithGooglePreview(): Promise<AuthUser> {
  await new Promise((resolve) => setTimeout(resolve, 180));
  return structuredClone(DEMO_GOOGLE_USER);
}

export async function signOutPreview(): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 100));
}

export interface TeamCodeLookupResult {
  found: boolean;
  squad: UserSquad | null;
  error?: string;
}

/**
 * Verifica un código de equipo contra el estado de demostración.
 * Al conectar el backend PHP (apiClientConfig.endpoints.verifyTeamCode), esta comprobación
 * y la validación del límite de 4 integrantes se realizarán exclusivamente en el servidor.
 */
export async function lookupSquadByTeamCode(
  rawCode: string,
  squads: UserSquad[],
  tournamentId: string
): Promise<TeamCodeLookupResult> {
  const normalized = normalizeTeamCode(rawCode);
  if (!normalized) {
    return {
      found: false,
      squad: null,
      error: 'Ingresá el código de equipo que te compartió el líder de la escuadra.',
    };
  }

  await new Promise((resolve) => setTimeout(resolve, 180));

  const match = squads.find(
    (s) => s.tournamentId === tournamentId && normalizeTeamCode(s.teamCode) === normalized
  );

  if (!match) {
    return {
      found: false,
      squad: null,
      error: 'Código de equipo incorrecto. Verificalo con el capitán e intentá nuevamente.',
    };
  }

  return {
    found: true,
    squad: match,
  };
}

export function buildSquadShareMessage(
  squadName: string,
  country: string,
  teamCode: string
): string {
  return [
    `¡Sumate a mi escuadra "${squadName}" (${country}) en COMPOSIO FF!`,
    `Competimos en el Torneo de Escuadras del 15 de diciembre de 2026 por 20.000 DIAMANTES (inscripción gratuita).`,
    `Código de equipo: ${teamCode}`,
    `Ingresá a COMPOSIO FF con Google, elegí el Torneo de Escuadras > "Ya tengo un código de equipo" e introducí el código ${teamCode}.`,
  ].join('\n');
}

export const RULES_ACCEPTED_STORAGE_KEY = 'composio_ff_rules_accepted_v1';

export function getRulesAcceptedPreference(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(RULES_ACCEPTED_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

export function setRulesAcceptedPreference(accepted: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    if (accepted) {
      window.localStorage.setItem(RULES_ACCEPTED_STORAGE_KEY, 'true');
    } else {
      window.localStorage.removeItem(RULES_ACCEPTED_STORAGE_KEY);
    }
  } catch {
    // Fallback silencioso si el navegador restringe localStorage
  }
}

export interface AccessInvitationResult {
  valid: boolean;
  message: string;
}

/**
 * Validación frontend temporal del código de invitación general de acceso (independiente del código de equipo).
 * NOTA DE SEGURIDAD: esta verificación en el navegador es solo para la fase frontend; al conectar
 * el backend PHP + JSON, la validación real deberá ejecutarse exclusivamente en el servidor.
 */
export async function verifyInvitationCode(rawCode: string): Promise<AccessInvitationResult> {
  const cleaned = rawCode.trim();
  if (!cleaned) {
    return {
      valid: false,
      message: 'Ingresá tu código de invitación para habilitar el acceso.',
    };
  }

  await new Promise((resolve) => setTimeout(resolve, 140));

  if (cleaned !== '2026') {
    return {
      valid: false,
      message: 'Código de invitación incorrecto. Verificalo e intentá nuevamente.',
    };
  }

  return {
    valid: true,
    message: '',
  };
}

export function isBackendReady(): boolean {
  return !apiClientConfig.isDemoMode;
}
