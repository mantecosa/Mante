import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  Award,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ShieldAlert,
  ShieldCheck,
  Trophy,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SITE_CONFIG } from '../data/demoData';
import { ArenaEmblemSvg, DiamondSvg } from './BrandIcons';

interface WelcomeRulesModalProps {
  isOpen: boolean;
  /** En la primera visita es obligatorio aceptar las reglas en la pantalla final */
  isMandatory: boolean;
  alreadyAccepted: boolean;
  onAcceptAndContinue: () => void;
  onCloseReview: () => void;
}

interface RuleSlide {
  id: number;
  title: string;
  subtitle: string;
  points: string[];
  prizeBreakdown?: {
    mode: string;
    amount: string;
    detail: string;
  }[];
  imageUrl: string;
  icon:
    | 'brand'
    | 'modes'
    | 'squads'
    | 'prizes'
    | 'fairplay'
    | 'verification'
    | 'accept';
}

const RULE_SLIDES: RuleSlide[] = [
  {
    id: 1,
    title: 'BIENVENIDO A COMPOSIO FF',
    subtitle: 'Torneos competitivos de Free Fire para Latinoamérica.',
    points: [
      'Calendario oficial, salas verificadas y reglas claras.',
      'Revisá estas normas breves antes de participar.',
    ],
    imageUrl: SITE_CONFIG.heroNarutoImageUrl,
    icon: 'brand',
  },
  {
    id: 2,
    title: 'MODALIDADES',
    subtitle: 'Dos torneos oficiales con inscripción gratuita.',
    points: [
      'Escuadras (15 de diciembre de 2026): equipos de 4 jugadores · 20.000 diamantes.',
      'Solitario (16 de diciembre de 2026): competencia individual · 10.000 diamantes.',
    ],
    imageUrl: SITE_CONFIG.worldCupImageUrl,
    icon: 'modes',
  },
  {
    id: 3,
    title: 'ESCUADRAS',
    subtitle: '52 jugadores en total: 13 escuadras de 4 integrantes.',
    points: [
      'Cada equipo tiene 1 capitán y 3 compañeros.',
      'El capitán crea un código único para sumar a su escuadra.',
      'No podés participar en dos escuadras del mismo torneo.',
    ],
    imageUrl: '/src/assets/images/banner_purgatorio_pro_1796750538582.jpg',
    icon: 'squads',
  },
  {
    id: 4,
    title: 'PREMIOS',
    subtitle: 'Entrega inmediata tras verificar los resultados oficiales.',
    points: [],
    prizeBreakdown: [
      {
        mode: 'ESCUADRAS',
        amount: '20.000 DIAMANTES',
        detail:
          'Corresponde a la escuadra ganadora y se comparte entre sus cuatro integrantes (5.000 diamantes por jugador).',
      },
      {
        mode: 'SOLITARIO',
        amount: '10.000 DIAMANTES',
        detail:
          'Premio único que corresponde íntegramente al jugador ganador.',
      },
    ],
    imageUrl: SITE_CONFIG.worldCupImageUrl,
    icon: 'prizes',
  },
  {
    id: 5,
    title: 'JUEGO LIMPIO',
    subtitle: 'Tolerancia cero frente a cualquier ventaja indebida.',
    points: [
      'Prohibido usar hacks, cheats, scripts o programas externos.',
      'Toda conducta antideportiva comprobada implica descalificación inmediata.',
    ],
    imageUrl: '/src/assets/images/banner_kalahari_elite_1796750538367.jpg',
    icon: 'fairplay',
  },
  {
    id: 6,
    title: 'VERIFICACIONES',
    subtitle: 'Controles para garantizar una competencia justa.',
    points: [
      'Debés brindar datos reales y jugar con tu cuenta legítima.',
      'COMPOSIO FF puede verificar identidad y descalificar incumplimientos.',
    ],
    imageUrl: '/src/assets/images/hero_arena_ff_1796750537650.jpg',
    icon: 'verification',
  },
  {
    id: 7,
    title: 'ACEPTACIÓN',
    subtitle: 'Confirmá que conocés las condiciones para ingresar.',
    points: [
      '52 jugadores (13 escuadras de 4) · Nivel 50+ · Latinoamérica · Gratis.',
      'Premios verificados y cumplimiento estricto de juego limpio.',
    ],
    imageUrl: SITE_CONFIG.worldCupImageUrl,
    icon: 'accept',
  },
];

function SlideIcon({ kind }: { kind: RuleSlide['icon'] }) {
  switch (kind) {
    case 'brand':
      return <ArenaEmblemSvg className="h-8 w-8" />;
    case 'modes':
      return <Trophy className="h-7 w-7 text-orange-400" />;
    case 'squads':
      return <Users className="h-7 w-7 text-orange-400" />;
    case 'prizes':
      return <DiamondSvg className="h-8 w-8" />;
    case 'fairplay':
      return <ShieldAlert className="h-7 w-7 text-red-400" />;
    case 'verification':
      return <UserCheck className="h-7 w-7 text-amber-400" />;
    case 'accept':
      return <ShieldCheck className="h-7 w-7 text-emerald-400" />;
  }
}

export function WelcomeRulesModal({
  isOpen,
  isMandatory,
  alreadyAccepted,
  onAcceptAndContinue,
  onCloseReview,
}: WelcomeRulesModalProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [checked, setChecked] = useState<boolean>(alreadyAccepted);
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});
  const touchStartXRef = useRef<number | null>(null);

  useEffect(() => {
    if (isOpen) {
      setSlideIndex(0);
      setDirection(1);
      setChecked(alreadyAccepted);
    }
  }, [isOpen, alreadyAccepted]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const totalSlides = RULE_SLIDES.length;
  const currentSlide = RULE_SLIDES[slideIndex];
  const isFirst = slideIndex === 0;
  const isLast = slideIndex === totalSlides - 1;

  const goToSlide = (nextIdx: number) => {
    if (nextIdx < 0 || nextIdx >= totalSlides || nextIdx === slideIndex) return;
    setDirection(nextIdx > slideIndex ? 1 : -1);
    setSlideIndex(nextIdx);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const startX = touchStartXRef.current;
    const endX = e.changedTouches[0]?.clientX ?? null;
    touchStartXRef.current = null;
    if (startX === null || endX === null) return;
    const delta = startX - endX;
    if (delta > 48 && !isLast) {
      goToSlide(slideIndex + 1);
    } else if (delta < -48 && !isFirst) {
      goToSlide(slideIndex - 1);
    }
  };

  const activeImageSrc = failedImages[currentSlide.id]
    ? SITE_CONFIG.worldCupFallbackUrl
    : currentSlide.imageUrl;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/88 p-0 backdrop-blur-md sm:items-center sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="composio-rules-slide-title"
    >
      {!isMandatory && (
        <button
          type="button"
          aria-label="Cerrar reglamento"
          onClick={onCloseReview}
          className="absolute inset-0"
        />
      )}

      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative z-10 flex h-[90svh] max-h-[680px] w-full max-w-2xl flex-col overflow-hidden rounded-t-[28px] border border-white/[0.16] bg-[#07080D] shadow-[0_32px_90px_-16px_rgba(0,0,0,0.95)] sm:h-[82svh] sm:rounded-[30px]"
      >
        {/* Fondo temático */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            key={activeImageSrc}
            src={activeImageSrc}
            alt={`Free Fire — ${currentSlide.title}`}
            width={1280}
            height={720}
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() =>
              setFailedImages((prev) => ({
                ...prev,
                [currentSlide.id]: true,
              }))
            }
            className="h-full w-full object-cover object-center opacity-38"
          />
          <div className="absolute inset-0 bg-[#05060A]/78" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#06070B]/92 via-[#070910]/72 to-[#050609]/96" />
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-300/55 to-transparent" />
        </div>

        {/* Cabecera limpia con marca y barra de progreso sin etiquetas innecesarias */}
        <header className="relative z-10 shrink-0 border-b border-white/[0.1] bg-[#06070B]/88 px-5 py-4 sm:px-8">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <ArenaEmblemSvg className="h-7 w-7" />
              <span className="font-display text-lg font-extrabold tracking-wider text-white">
                {SITE_CONFIG.brandName}
              </span>
            </div>

            {!isMandatory && (
              <button
                type="button"
                onClick={onCloseReview}
                className="flex min-h-[40px] min-w-[40px] -mr-2 items-center justify-center rounded-xl text-zinc-400 transition-colors hover:bg-white/[0.08] hover:text-white"
                aria-label="Cerrar reglamento"
              >
                <X className="h-5 w-5" />
              </button>
            )}
          </div>

          <div
            className="mt-3.5 grid grid-cols-7 gap-1.5"
            role="tablist"
            aria-label="Progreso del reglamento"
          >
            {RULE_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={idx === slideIndex}
                aria-label={slide.title}
                onClick={() => goToSlide(idx)}
                className="group py-1.5 focus-visible:outline-2 focus-visible:outline-orange-400"
              >
                <span
                  className={`block h-1.5 w-full rounded-full transition-all duration-300 ${
                    idx === slideIndex
                      ? 'bg-orange-400 shadow-[0_0_10px_rgba(249,115,22,0.7)]'
                      : idx < slideIndex
                        ? 'bg-sky-400/80'
                        : 'bg-white/18 group-hover:bg-white/35'
                  }`}
                />
              </button>
            ))}
          </div>
        </header>

        {/* Contenido principal simplificado y de lectura cómoda en Android */}
        <div className="relative z-10 flex flex-1 flex-col justify-center overflow-y-auto px-5 py-6 sm:px-9 sm:py-8">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentSlide.id}
              custom={direction}
              initial={{ opacity: 0, x: direction * 32 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -32 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto w-full max-w-xl"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl border border-white/[0.15] bg-black/55 shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-md">
                  <SlideIcon kind={currentSlide.icon} />
                </span>
                <h1
                  id="composio-rules-slide-title"
                  className="font-display text-3xl font-extrabold leading-[0.98] tracking-wide text-white drop-shadow-[0_4px_18px_rgba(0,0,0,0.85)] sm:text-5xl"
                >
                  {currentSlide.title}
                </h1>
              </div>

              <p className="mt-4 text-base font-medium leading-relaxed text-sky-100 sm:text-lg">
                {currentSlide.subtitle}
              </p>

              {currentSlide.points.length > 0 && (
                <ul className="mt-5 space-y-3">
                  {currentSlide.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 rounded-2xl border border-white/[0.11] bg-black/50 px-4 py-3.5 text-[15px] leading-relaxed text-zinc-100 backdrop-blur-md sm:text-base"
                    >
                      <Award className="mt-1 h-4 w-4 shrink-0 text-orange-400" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              )}

              {/* Distribución clara de premios por modalidad */}
              {currentSlide.prizeBreakdown && (
                <div className="mt-5 space-y-3.5">
                  {currentSlide.prizeBreakdown.map((item) => (
                    <div
                      key={item.mode}
                      className="rounded-2xl border border-sky-400/25 bg-black/55 p-4 backdrop-blur-md sm:p-5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-display text-sm font-extrabold tracking-[0.18em] text-orange-400">
                          {item.mode}
                        </span>
                        <span className="inline-flex items-center gap-1.5 bg-gradient-to-r from-sky-100 via-cyan-300 to-sky-400 bg-clip-text font-display text-xl font-extrabold tracking-wide text-transparent sm:text-2xl">
                          <DiamondSvg className="h-5 w-5 shrink-0" />
                          {item.amount}
                        </span>
                      </div>
                      <p className="mt-2 text-[15px] leading-relaxed text-zinc-200 sm:text-base">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Pantalla final: Nota oficial + Casilla de aceptación */}
              {isLast && (
                <div className="mt-5 space-y-4">
                  <div className="flex items-start gap-2.5 rounded-2xl border border-amber-500/25 bg-amber-500/[0.08] p-3.5 text-xs text-amber-100/95 sm:text-sm">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                    <p className="leading-relaxed">
                      COMPOSIO FF se reserva el derecho de verificar datos y descalificar a quienes incumplan las reglas.
                    </p>
                  </div>

                  {!isMandatory && alreadyAccepted ? (
                    <div className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-400">
                      <CheckCircle2 className="h-4 w-4 shrink-0" />
                      <span>Ya aceptaste las reglas oficiales de COMPOSIO FF.</span>
                    </div>
                  ) : (
                    <label className="flex min-h-[52px] cursor-pointer items-center gap-3 rounded-2xl border border-white/[0.16] bg-black/60 px-4 py-3 select-none">
                      <span className="relative flex h-6 w-6 shrink-0 items-center justify-center">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={(e) => setChecked(e.target.checked)}
                          className="peer sr-only"
                        />
                        <span className="flex h-6 w-6 items-center justify-center rounded-lg border border-white/30 bg-black/70 transition-all peer-checked:border-orange-400 peer-checked:bg-orange-500 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-orange-400">
                          {checked && <Check className="h-4 w-4 stroke-[3] text-zinc-950" />}
                        </span>
                      </span>
                      <span className="text-sm font-extrabold tracking-wider text-white">
                        HE LEÍDO Y ACEPTO LAS REGLAS
                      </span>
                    </label>
                  )}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controles inferiores */}
        <footer className="relative z-10 shrink-0 border-t border-white/[0.12] bg-[#06070B]/92 px-5 py-4 backdrop-blur-xl sm:px-8 pb-safe">
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              disabled={isFirst}
              onClick={() => goToSlide(slideIndex - 1)}
              className={`inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-2xl border px-4 text-xs font-extrabold tracking-wider transition-colors sm:px-6 sm:text-sm whitespace-nowrap ${
                isFirst
                  ? 'cursor-not-allowed border-white/[0.06] bg-white/[0.02] text-zinc-600'
                  : 'border-white/[0.14] bg-white/[0.06] text-zinc-100 hover:bg-white/[0.12]'
              }`}
            >
              <ChevronLeft className="h-4 w-4" />
              <span>ANTERIOR</span>
            </button>

            {!isLast ? (
              <button
                type="button"
                onClick={() => goToSlide(slideIndex + 1)}
                className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-2xl bg-orange-500 px-6 text-xs font-extrabold tracking-wider text-zinc-950 shadow-[0_12px_28px_-8px_rgba(249,115,22,0.55)] transition-all hover:bg-orange-400 sm:px-7 sm:text-sm whitespace-nowrap"
              >
                <span>SIGUIENTE</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            ) : !isMandatory && alreadyAccepted ? (
              <button
                type="button"
                onClick={onCloseReview}
                className="inline-flex min-h-[48px] items-center justify-center rounded-2xl bg-orange-500 px-7 text-xs font-extrabold tracking-wider text-zinc-950 transition-colors hover:bg-orange-400 sm:text-sm whitespace-nowrap"
              >
                CERRAR
              </button>
            ) : (
              <button
                type="button"
                disabled={!checked}
                onClick={onAcceptAndContinue}
                className={`inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl px-6 text-xs font-extrabold tracking-wider transition-all sm:px-7 sm:text-sm whitespace-nowrap ${
                  checked
                    ? 'bg-gradient-to-r from-orange-500 via-orange-500 to-amber-500 text-zinc-950 shadow-[0_14px_34px_-8px_rgba(249,115,22,0.62)] hover:brightness-105'
                    : 'cursor-not-allowed border border-white/[0.1] bg-white/[0.06] text-zinc-500'
                }`}
              >
                <span>ACEPTAR Y CONTINUAR</span>
              </button>
            )}
          </div>
        </footer>
      </motion.div>
    </div>
  );
}
