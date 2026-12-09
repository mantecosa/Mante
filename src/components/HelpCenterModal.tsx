import { useState } from 'react';
import {
  ChevronDown,
  ClipboardList,
  Flag,
  HelpCircle,
  LifeBuoy,
  MessageSquare,
  Users,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { DiamondSvg } from './BrandIcons';

interface HelpCenterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type HelpCategoryId =
  | 'faq'
  | 'registration'
  | 'team-codes'
  | 'report'
  | 'prizes'
  | 'contact';

interface HelpCategoryMeta {
  id: HelpCategoryId;
  label: string;
  shortLabel: string;
}

const HELP_CATEGORIES: HelpCategoryMeta[] = [
  { id: 'faq', label: 'Preguntas frecuentes', shortLabel: 'Preguntas frecuentes' },
  { id: 'registration', label: 'Problemas de inscripción', shortLabel: 'Inscripción' },
  { id: 'team-codes', label: 'Problemas con códigos de equipo', shortLabel: 'Códigos de equipo' },
  { id: 'report', label: 'Reportar un jugador', shortLabel: 'Reportar jugador' },
  { id: 'prizes', label: 'Consultar sobre premios', shortLabel: 'Premios' },
  { id: 'contact', label: 'Contactar con la organización', shortLabel: 'Organización' },
];

const FAQ_ITEMS = [
  {
    q: '¿Cómo ingreso y me registro en COMPOSIO FF?',
    a: 'Hacé clic en el botón INGRESAR, introducí tu código de invitación y luego continuá con tu cuenta de Google. El acceso a la plataforma y la inscripción a cada torneo son procesos independientes.',
  },
  {
    q: '¿Qué requisitos necesita mi cuenta de Free Fire para competir?',
    a: 'Necesitás una cuenta de Free Fire de nivel 50 o superior, un ID válido y competir desde países de Latinoamérica habilitados (Perú, Bolivia, Colombia, Chile, Argentina, México, Ecuador y región LATAM).',
  },
  {
    q: '¿Cómo se reparten los premios en diamantes?',
    a: 'En el Torneo de Escuadras el equipo ganador recibe 20.000 diamantes (5.000 por cada uno de los 4 integrantes). En el Torneo Solitario el ganador recibe 10.000 diamantes.',
  },
  {
    q: '¿Dónde se transmiten las partidas oficiales?',
    a: 'Las salas competitivas y finales se transmiten en vivo a través de nuestro canal oficial de Twitch enlazado en la página principal.',
  },
] as const;

export function HelpCenterModal({ isOpen, onClose }: HelpCenterModalProps) {
  const [activeTab, setActiveTab] = useState<HelpCategoryId>('faq');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [channelNotice, setChannelNotice] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSelectTab = (id: HelpCategoryId) => {
    setActiveTab(id);
    setChannelNotice(null);
  };

  const triggerOfficialChannelNotice = (topicLabel: string) => {
    setChannelNotice(
      `El canal oficial de atención para «${topicLabel}» está preparado y será habilitado directamente por la organización de COMPOSIO FF.`
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/82 p-0 backdrop-blur-md sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="help-center-title"
    >
      <button
        type="button"
        aria-label="Cerrar Centro de ayuda"
        onClick={onClose}
        className="absolute inset-0"
      />

      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className="glass-panel relative z-10 flex max-h-[92svh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl sm:rounded-3xl"
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-orange-400/70 to-transparent" />

        {/* Cabecera fija */}
        <header className="flex shrink-0 items-start justify-between gap-4 border-b border-white/[0.08] bg-black/45 px-5 py-4 backdrop-blur-md sm:px-7 sm:py-5">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-orange-500/35 bg-orange-500/[0.14] text-orange-400">
              <LifeBuoy className="h-5 w-5" />
            </div>
            <div>
              <p className="font-display text-[11px] font-bold tracking-[0.24em] text-orange-400">
                SOPORTE AL COMPETIDOR · COMPOSIO FF
              </p>
              <h2
                id="help-center-title"
                className="mt-0.5 font-display text-2xl font-extrabold tracking-wide text-white sm:text-3xl"
              >
                CENTRO DE AYUDA
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex min-h-[44px] min-w-[44px] -mr-2 -mt-1 items-center justify-center rounded-xl text-zinc-400 transition-colors hover:bg-white/[0.08] hover:text-white"
            aria-label="Cerrar Centro de ayuda"
          >
            <X className="h-5 w-5" />
          </button>
        </header>

        {/* Navegación por categorías (deslizable en móvil, cuadrícula compacta en escritorio) */}
        <nav
          aria-label="Categorías del Centro de ayuda"
          className="shrink-0 border-b border-white/[0.08] bg-white/[0.02] px-4 py-3 sm:px-7"
        >
          <div className="flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
            {HELP_CATEGORIES.map((category) => {
              const isSelected = activeTab === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => handleSelectTab(category.id)}
                  className={`inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-xl border px-3.5 text-xs font-bold tracking-wide transition-all ${
                    isSelected
                      ? 'border-orange-500/60 bg-orange-500/20 text-white shadow-[0_0_18px_-4px_rgba(249,115,22,0.55)]'
                      : 'border-white/[0.1] bg-white/[0.03] text-zinc-400 hover:border-white/[0.2] hover:text-white'
                  }`}
                >
                  {category.id === 'faq' && <HelpCircle className="h-3.5 w-3.5" />}
                  {category.id === 'registration' && <ClipboardList className="h-3.5 w-3.5" />}
                  {category.id === 'team-codes' && <Users className="h-3.5 w-3.5" />}
                  {category.id === 'report' && <Flag className="h-3.5 w-3.5" />}
                  {category.id === 'prizes' && <DiamondSvg className="h-3.5 w-3.5" />}
                  {category.id === 'contact' && <MessageSquare className="h-3.5 w-3.5" />}
                  <span>{category.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </nav>

        {/* Contenido interactivo */}
        <div className="flex-1 overflow-y-auto px-5 py-5 pb-safe sm:px-7 sm:py-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-4"
            >
              {activeTab === 'faq' && (
                <div className="space-y-3">
                  <div>
                    <h3 className="font-display text-xl font-extrabold tracking-wide text-white">
                      PREGUNTAS FRECUENTES
                    </h3>
                    <p className="mt-1 text-xs text-zinc-400">
                      Respuestas rápidas sobre acceso, requisitos y funcionamiento de los torneos.
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    {FAQ_ITEMS.map((item, idx) => {
                      const expanded = openFaqIdx === idx;
                      return (
                        <div
                          key={item.q}
                          className="overflow-hidden rounded-2xl border border-white/[0.09] bg-white/[0.03]"
                        >
                          <button
                            type="button"
                            onClick={() => setOpenFaqIdx(expanded ? null : idx)}
                            aria-expanded={expanded}
                            className="flex min-h-[52px] w-full items-center justify-between gap-3 px-4 py-3 text-left text-sm font-semibold text-white transition-colors hover:bg-white/[0.04]"
                          >
                            <span>{item.q}</span>
                            <ChevronDown
                              className={`h-4 w-4 shrink-0 text-orange-400 transition-transform duration-200 ${
                                expanded ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                          {expanded && (
                            <div className="border-t border-white/[0.07] px-4 py-3 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                              {item.a}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {activeTab === 'registration' && (
                <div className="space-y-4">
                  <div>
                    <h3 className="font-display text-xl font-extrabold tracking-wide text-white">
                      PROBLEMAS DE INSCRIPCIÓN
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-zinc-300">
                      Si tuviste inconvenientes al ingresar con tu código de invitación o al
                      completar tu inscripción en el Torneo de Escuadras o Solitario, revisá estos
                      puntos clave:
                    </p>
                  </div>

                  <ul className="space-y-2.5 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                    <li className="rounded-2xl border border-white/[0.08] bg-white/[0.03] px-4 py-3">
                      Verificá que aceptaste el reglamento inicial antes de intentar ingresar con tu
                      cuenta de Google.
                    </li>
                    <li className="rounded-2xl border border-white/[0.08] bg-white/[0.03] px-4 py-3">
                      Confirmá que tu ID de Free Fire no tenga espacios ni caracteres extra y que tu
                      cuenta cumpla el nivel mínimo 50.
                    </li>
                    <li className="rounded-2xl border border-white/[0.08] bg-white/[0.03] px-4 py-3">
                      Recordá que el registro en la plataforma y la inscripción a cada torneo se
                      realizan en pasos separados.
                    </li>
                  </ul>

                  <button
                    type="button"
                    onClick={() => triggerOfficialChannelNotice('Problemas de inscripción')}
                    className="inline-flex min-h-[46px] items-center justify-center rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-5 text-xs font-extrabold tracking-wider text-zinc-950 transition-all hover:brightness-105"
                  >
                    SOLICITAR ASISTENCIA DE INSCRIPCIÓN
                  </button>
                </div>
              )}

              {activeTab === 'team-codes' && (
                <div className="space-y-4">
                  <div>
                    <h3 className="font-display text-xl font-extrabold tracking-wide text-white">
                      PROBLEMAS CON CÓDIGOS DE EQUIPO
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-zinc-300">
                      El código de equipo sirve exclusivamente para unir a los 4 integrantes de una
                      misma escuadra en el Torneo de Escuadras.
                    </p>
                  </div>

                  <ul className="space-y-2.5 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                    <li className="rounded-2xl border border-white/[0.08] bg-white/[0.03] px-4 py-3">
                      <strong className="text-white">No lo confundas con el código de invitación:</strong>{' '}
                      el código de invitación se usa al pulsar «INGRESAR», mientras que el código de
                      equipo lo crea tu capitán dentro de Escuadras.
                    </li>
                    <li className="rounded-2xl border border-white/[0.08] bg-white/[0.03] px-4 py-3">
                      Cada escuadra admite un máximo de 4 jugadores y cada código es único dentro
                      del torneo.
                    </li>
                    <li className="rounded-2xl border border-white/[0.08] bg-white/[0.03] px-4 py-3">
                      Un jugador no puede pertenecer a dos escuadras al mismo tiempo en la misma
                      edición.
                    </li>
                  </ul>

                  <button
                    type="button"
                    onClick={() => triggerOfficialChannelNotice('Problemas con códigos de equipo')}
                    className="inline-flex min-h-[46px] items-center justify-center rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-5 text-xs font-extrabold tracking-wider text-zinc-950 transition-all hover:brightness-105"
                  >
                    CONSULTAR CÓDIGO DE EQUIPO
                  </button>
                </div>
              )}

              {activeTab === 'report' && (
                <div className="space-y-4">
                  <div>
                    <h3 className="font-display text-xl font-extrabold tracking-wide text-white">
                      REPORTAR UN JUGADOR
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-zinc-300">
                      Mantenemos un entorno competitivo justo. Si detectaste uso de hacks,
                      programas externos o conductas antideportivas en una partida oficial, prepará
                      la siguiente información para el equipo organizador:
                    </p>
                  </div>

                  <ul className="space-y-2.5 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                    <li className="rounded-2xl border border-white/[0.08] bg-white/[0.03] px-4 py-3">
                      ID de Free Fire del jugador reportado y nombre de la escuadra (si corresponde).
                    </li>
                    <li className="rounded-2xl border border-white/[0.08] bg-white/[0.03] px-4 py-3">
                      Fecha del torneo, modalidad (Escuadras o Solitario) y captura o clip de video
                      del momento observado.
                    </li>
                  </ul>

                  <button
                    type="button"
                    onClick={() => triggerOfficialChannelNotice('Reportar un jugador')}
                    className="inline-flex min-h-[46px] items-center justify-center rounded-xl border border-red-400/45 bg-red-500/20 px-5 text-xs font-extrabold tracking-wider text-red-100 transition-colors hover:bg-red-500/30"
                  >
                    INICIAR REPORTE DE JUEGO LIMPIO
                  </button>
                </div>
              )}

              {activeTab === 'prizes' && (
                <div className="space-y-4">
                  <div>
                    <h3 className="font-display text-xl font-extrabold tracking-wide text-white">
                      CONSULTAR SOBRE PREMIOS
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-zinc-300">
                      Los diamantes se asignan tras validar los resultados oficiales de la partida y
                      confirmar los ID de Free Fire registrados por los ganadores.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl border border-sky-400/25 bg-sky-500/[0.08] p-4">
                      <p className="font-display text-xs font-bold tracking-[0.2em] text-sky-300">
                        TORNEO DE ESCUADRAS
                      </p>
                      <p className="mt-1 font-display text-2xl font-extrabold text-white">
                        20.000 DIAMANTES
                      </p>
                      <p className="mt-1 text-xs text-zinc-300">
                        5.000 diamantes por cada integrante de la escuadra ganadora.
                      </p>
                    </div>
                    <div className="rounded-2xl border border-amber-400/25 bg-amber-500/[0.08] p-4">
                      <p className="font-display text-xs font-bold tracking-[0.2em] text-amber-300">
                        TORNEO SOLITARIO
                      </p>
                      <p className="mt-1 font-display text-2xl font-extrabold text-white">
                        10.000 DIAMANTES
                      </p>
                      <p className="mt-1 text-xs text-zinc-300">
                        Premio único para el jugador ganador verificado.
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => triggerOfficialChannelNotice('Consultar sobre premios')}
                    className="inline-flex min-h-[46px] items-center justify-center rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-5 text-xs font-extrabold tracking-wider text-zinc-950 transition-all hover:brightness-105"
                  >
                    CONSULTAR ESTADO DE PREMIO
                  </button>
                </div>
              )}

              {activeTab === 'contact' && (
                <div className="space-y-4">
                  <div>
                    <h3 className="font-display text-xl font-extrabold tracking-wide text-white">
                      CONTACTAR CON LA ORGANIZACIÓN
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-zinc-300">
                      Este espacio está preparado para conectar los canales oficiales de atención de
                      COMPOSIO FF para consultas administrativas, incidencias de sala o coordinación
                      de torneos.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/[0.1] bg-white/[0.03] p-4 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                    Los enlaces y vías directas de soporte oficial se vincularán aquí una vez que la
                    organización habilite los canales activos de atención para la temporada.
                  </div>

                  <button
                    type="button"
                    onClick={() => triggerOfficialChannelNotice('Contactar con la organización')}
                    className="inline-flex min-h-[46px] items-center justify-center rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-5 text-xs font-extrabold tracking-wider text-zinc-950 transition-all hover:brightness-105"
                  >
                    ABRIR CANAL OFICIAL DE SOPORTE
                  </button>
                </div>
              )}

              {channelNotice && (
                <div
                  role="status"
                  className="rounded-2xl border border-orange-500/35 bg-orange-500/[0.12] px-4 py-3 text-xs leading-relaxed text-orange-100"
                >
                  {channelNotice}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <footer className="flex shrink-0 items-center justify-between gap-3 border-t border-white/[0.08] bg-black/45 px-5 py-3.5 sm:px-7">
          <p className="text-[11px] text-zinc-400">
            COMPOSIO FF · Soporte competitivo
          </p>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[40px] items-center justify-center rounded-xl border border-white/[0.14] bg-white/[0.05] px-4 text-xs font-bold tracking-wider text-zinc-200 transition-colors hover:bg-white/[0.1] hover:text-white"
          >
            CERRAR
          </button>
        </footer>
      </motion.div>
    </div>
  );
}
