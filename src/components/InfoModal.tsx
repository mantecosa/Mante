import { X } from 'lucide-react';
import type { FooterInfoTopic } from './Footer';

interface InfoModalProps {
  topic: FooterInfoTopic | null;
  onClose: () => void;
}

const TOPIC_CONTENT: Record<FooterInfoTopic, { title: string; paragraphs: string[] }> = {
  Twitch: {
    title: 'Transmisión oficial en Twitch',
    paragraphs: [
      'El enlace oficial del canal de Twitch se configura mediante la variable de entorno VITE_TWITCH_URL antes del inicio de cada evento.',
      'Al pulsar el botón "VER TRANSMISIÓN" se abrirá el canal oficial en Twitch en una pestaña nueva para seguir los torneos de COMPOSIO FF.',
    ],
  },
  YouTube: {
    title: 'Canal oficial de YouTube',
    paragraphs: [
      'Al presionar YouTube se abrirá la página principal oficial en una nueva pestaña.',
    ],
  },
  Reglamento: {
    title: 'Reglamento general de torneos',
    paragraphs: [
      '1. La inscripción a los torneos oficiales de COMPOSIO FF es 100% gratuita.',
      '2. En modalidad ESCUADRA, cada equipo debe estar compuesto por exactamente 4 integrantes. Un jugador no puede pertenecer a dos escuadras del mismo torneo.',
      '3. Queda estrictamente prohibido el uso de programas externos, archivos modificados o alianzas entre rivales. Cualquier infracción deriva en descalificación inmediata.',
      '4. Los premios en diamantes se entregan únicamente a los IDs de Free Fire verificados del equipo o jugador ganador.',
    ],
  },
  'Términos y condiciones': {
    title: 'Términos y condiciones',
    paragraphs: [
      'COMPOSIO FF es una plataforma independiente de organización de torneos competitivos de Free Fire.',
      'La cuenta de Google se utilizará exclusivamente para identificar al usuario (nombre, correo electrónico y foto de perfil) sin acceso al buzón de Gmail.',
      'Las fechas y horarios oficiales pueden ser ajustados por la organización con aviso previo en la plataforma.',
    ],
  },
};

export function InfoModal({ topic, onClose }: InfoModalProps) {
  if (!topic) return null;
  const content = TOPIC_CONTENT[topic];

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/80 p-0 backdrop-blur-sm sm:items-center sm:p-4">
      <button
        type="button"
        aria-label="Cerrar aviso"
        onClick={onClose}
        className="absolute inset-0"
      />
      <div className="glass-panel relative z-10 w-full max-w-md rounded-t-3xl p-6 sm:rounded-3xl sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-2xl font-extrabold tracking-wide text-white">
            {content.title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="flex min-h-[40px] min-w-[40px] -mr-2 -mt-2 items-center justify-center rounded-xl text-zinc-400 hover:bg-white/[0.08] hover:text-white"
            aria-label="Cerrar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 space-y-3 text-sm leading-relaxed text-zinc-300">
          {content.paragraphs.map((text, idx) => (
            <p key={idx}>{text}</p>
          ))}
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] w-full rounded-xl bg-orange-500 px-5 text-sm font-bold text-zinc-950 transition-colors hover:bg-orange-400 sm:w-auto"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
}
