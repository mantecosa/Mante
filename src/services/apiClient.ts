/**
 * Cliente API centralizado para COMPOSIO FF.
 *
 * Preparado para conectarse posteriormente al backend PHP con almacenamiento JSON
 * mediante la variable de entorno VITE_API_BASE_URL.
 *
 * Seguridad:
 * - No se guardan credenciales, secretos OAuth ni tokens privados en el navegador.
 * - Cuando el backend PHP esté activo, la validación de códigos de equipo, la unicidad por torneo,
 *   el límite de 4 integrantes y la restricción de una escuadra por jugador se validarán en el servidor.
 * - No se invocan endpoints ficticios mientras VITE_API_BASE_URL no esté configurado.
 */

export class ApiClientError extends Error {
  public readonly status: number;

  constructor(message: string, status = 500) {
    super(message);
    this.name = 'ApiClientError';
    this.status = status;
  }
}

const rawBaseUrl = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.trim() ?? '';

export const apiClientConfig = {
  baseUrl: rawBaseUrl.replace(/\/+$/, ''),
  isDemoMode: rawBaseUrl.length === 0,
  /** Rutas previstas para la futura conexión con PHP + JSON */
  endpoints: {
    authGoogle: '/auth-google.php',
    squads: '/squads.php',
    verifyTeamCode: '/verify-team-code.php',
    joinSquad: '/join-squad.php',
    soloRegister: '/solo-register.php',
  },
} as const;

export interface ApiRequestInit {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  body?: unknown;
  signal?: AbortSignal;
}

export async function apiRequest<T>(path: string, init: ApiRequestInit = {}): Promise<T> {
  if (apiClientConfig.isDemoMode) {
    throw new ApiClientError(
      'Modo demostración activo: configura VITE_API_BASE_URL para conectar con el backend PHP.',
      503
    );
  }

  const normalized = path.startsWith('/') ? path : `/${path}`;
  const response = await fetch(`${apiClientConfig.baseUrl}${normalized}`, {
    method: init.method ?? 'GET',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: init.body !== undefined ? JSON.stringify(init.body) : undefined,
    signal: init.signal,
  });

  if (!response.ok) {
    throw new ApiClientError(`Error del servidor (${response.status})`, response.status);
  }

  return (await response.json()) as T;
}
