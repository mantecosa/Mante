import type { CountdownParts } from '../types/domain';

/**
 * Calcula el contador regresivo tomando siempre como referencia la zona horaria
 * oficial de Argentina (America/Argentina/Buenos_Aires, UTC-3 sin horario de verano).
 *
 * Si `startTimeArgentina` es null (pendiente de configurar), calcula la cuenta regresiva
 * exacta hacia el inicio del día en Argentina (00:00:00 ART = 03:00:00 UTC) sin inventar
 * un horario de inicio en pantalla.
 */
export function getArgentinaCountdownParts(
  dateISO: string,
  startTimeArgentina: string | null,
  nowMs: number = Date.now()
): CountdownParts {
  const safeTime =
    startTimeArgentina && /^\d{2}:\d{2}$/.test(startTimeArgentina)
      ? `${startTimeArgentina}:00`
      : '00:00:00';

  // Argentina opera permanentemente en UTC-03:00
  const targetMs = new Date(`${dateISO}T${safeTime}-03:00`).getTime();
  const diffMs = targetMs - nowMs;

  if (Number.isNaN(targetMs) || diffMs <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isStarted: true };
  }

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const remAfterDays = totalSeconds % 86400;
  const hours = Math.floor(remAfterDays / 3600);
  const remAfterHours = remAfterDays % 3600;
  const minutes = Math.floor(remAfterHours / 60);
  const seconds = remAfterHours % 60;

  return { days, hours, minutes, seconds, isStarted: false };
}

export function padTwo(value: number): string {
  return String(value).padStart(2, '0');
}

export function getInitials(name: string): string {
  const cleaned = name.replace(/[^a-zA-Z0-9\s]/g, '').trim();
  if (!cleaned) return 'FF';
  const parts = cleaned.split(/\s+/);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return cleaned.slice(0, 2).toUpperCase();
}
