import { useState } from 'react';
import { ArrowRight, CheckCircle2, Globe, Hash, X } from 'lucide-react';
import { LATAM_COUNTRIES } from '../data/demoData';
import type { SoloRegistration, UpcomingTournament } from '../types/domain';
import { DiamondSvg } from './BrandIcons';

interface SoloRegisterModalProps {
  isOpen: boolean;
  tournament: UpcomingTournament | null;
  existingRegistration: SoloRegistration | null;
  onClose: () => void;
  onSubmitSolo: (payload: { freeFireId: string; country: string }) => void;
  onGoToMyTournaments: () => void;
}

export function SoloRegisterModal({
  isOpen,
  tournament,
  existingRegistration,
  onClose,
  onSubmitSolo,
  onGoToMyTournaments,
}: SoloRegisterModalProps) {
  const [freeFireId, setFreeFireId] = useState(existingRegistration?.freeFireId ?? '');
  const [country, setCountry] = useState(existingRegistration?.country ?? 'Argentina');
  const [error, setError] = useState<string | null>(null);
  const [justSubmitted, setJustSubmitted] = useState(false);

  if (!isOpen || !tournament) return null;

  const isConfirmed = Boolean(existingRegistration) || justSubmitted;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedId = freeFireId.trim();
    if (!/^\d{6,14}$/.test(cleanedId)) {
      setError('Ingresá un ID de Free Fire válido (entre 6 y 14 dígitos numéricos).');
      return;
    }
    if (!country) {
      setError('Seleccioná tu país latinoamericano.');
      return;
    }
    setError(null);
    onSubmitSolo({ freeFireId: cleanedId, country });
    setJustSubmitted(true);
  };

  const handleClose = () => {
    setJustSubmitted(false);
    setError(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/80 p-0 backdrop-blur-sm sm:items-center sm:p-4">
      <button
        type="button"
        aria-label="Cerrar ventana"
        onClick={handleClose}
        className="absolute inset-0"
      />

      <div className="glass-panel relative z-10 w-full max-w-md rounded-t-3xl p-6 sm:rounded-3xl sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-display text-xs font-bold tracking-[0.22em] text-sky-400">
              INSCRIPCIÓN INDIVIDUAL · {tournament.displayDate.toUpperCase()}
            </p>
            <h2 className="mt-1 font-display text-3xl font-extrabold tracking-wide text-white">
              {tournament.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="flex min-h-[40px] min-w-[40px] -mr-2 -mt-2 items-center justify-center rounded-xl text-zinc-400 hover:bg-white/[0.08] hover:text-white"
            aria-label="Cerrar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Premio */}
        <div className="mt-4 flex items-center justify-between rounded-2xl border border-sky-400/20 bg-black/40 px-4 py-3">
          <span className="text-xs text-zinc-400">Premio oficial</span>
          <span className="inline-flex items-center gap-2 bg-gradient-to-r from-sky-100 via-cyan-300 to-sky-400 bg-clip-text font-display text-2xl font-extrabold text-transparent">
            <DiamondSvg className="h-6 w-6" />
            {tournament.prizeLabel}
          </span>
        </div>

        {isConfirmed ? (
          <div className="mt-6 space-y-5 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-500/30 bg-emerald-500/15 text-emerald-400">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <div>
              <p className="text-xs font-bold tracking-wider text-emerald-400">
                INSCRIPCIÓN CONFIRMADA (DEMO)
              </p>
              <h3 className="mt-1 font-display text-2xl font-extrabold text-white">
                Ya estás anotado en el Torneo Solitario
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                ID de Free Fire:{' '}
                <strong className="font-mono-num text-zinc-100">
                  {existingRegistration?.freeFireId ?? freeFireId}
                </strong>{' '}
                · País:{' '}
                <strong className="text-zinc-100">
                  {existingRegistration?.country ?? country}
                </strong>
              </p>
            </div>

            <div className="flex flex-col gap-2.5 sm:flex-row">
              <button
                type="button"
                onClick={() => {
                  handleClose();
                  onGoToMyTournaments();
                }}
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 text-sm font-bold text-zinc-950 transition-colors hover:bg-orange-400"
              >
                <span>Ver en Mis torneos</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleClose}
                className="min-h-[48px] rounded-xl border border-white/12 bg-white/[0.05] px-5 text-sm font-semibold text-zinc-200 hover:bg-white/[0.1]"
              >
                Cerrar
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <p className="text-xs leading-relaxed text-zinc-400">
              Participación individual: solo necesitás ingresar tu ID de Free Fire y tu país. No requiere escuadra ni contraseña.
            </p>

            <label className="block space-y-1.5">
              <span className="flex items-center gap-1.5 text-xs font-semibold text-zinc-300">
                <Hash className="h-3.5 w-3.5 text-sky-400" />
                ID de Free Fire
              </span>
              <input
                type="text"
                inputMode="numeric"
                value={freeFireId}
                onChange={(e) => setFreeFireId(e.target.value)}
                placeholder="Ej. 284910384"
                className="h-12 w-full rounded-xl border border-white/[0.14] bg-black/50 px-4 font-mono-num text-sm text-white placeholder:text-zinc-500 focus:border-sky-400/70 focus:outline-none"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="flex items-center gap-1.5 text-xs font-semibold text-zinc-300">
                <Globe className="h-3.5 w-3.5 text-sky-400" />
                País latinoamericano
              </span>
              <select
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="h-12 w-full rounded-xl border border-white/[0.14] bg-[#0B0D13] px-4 text-sm text-white focus:border-sky-400/70 focus:outline-none"
              >
                {LATAM_COUNTRIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>

            {error && (
              <p className="text-xs font-medium text-red-400" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="mt-2 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-orange-500 px-6 text-sm font-extrabold tracking-wide text-zinc-950 transition-colors hover:bg-orange-400"
            >
              <span>Confirmar inscripción gratuita</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <p className="text-center text-[11px] text-zinc-500">
              Inscripción de demostración frontend · El registro definitivo se validará en el backend.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
