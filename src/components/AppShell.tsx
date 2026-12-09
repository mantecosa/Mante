import type { ReactNode } from 'react';
import { Award, Home, Shield, Trophy, User } from 'lucide-react';
import { SITE_CONFIG } from '../data/demoData';
import type { AppRouteView, AuthUser } from '../types/domain';
import { ArenaEmblemSvg } from './BrandIcons';
import { PlayerAvatar } from './MediaBanner';

interface AppShellProps {
  activeView: AppRouteView;
  user: AuthUser | null;
  enrolledCount: number;
  onNavigateView: (view: AppRouteView) => void;
  onScrollToSection: (sectionId: string) => void;
  onOpenAuth: () => void;
  children: ReactNode;
}

export function AppShell({
  activeView,
  user,
  enrolledCount,
  onNavigateView,
  onScrollToSection,
  onOpenAuth,
  children,
}: AppShellProps) {
  return (
    <div className="min-h-screen bg-[#04070F] text-slate-100">
      {/* Header flotante translúcido optimizado para Android y escritorio */}
      <header className="fixed inset-x-0 top-0 z-40 border-b border-sky-400/[0.12] bg-[#04070F]/94 md:bg-[#04070F]/84 md:backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-6 px-4 sm:px-8 md:h-16">
          {/* Zona 1: Logo COMPOSIO FF */}
          <button
            type="button"
            onClick={() => onScrollToSection('inicio')}
            className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
          >
            <ArenaEmblemSvg className="h-7 w-7" />
            <span className="font-display text-2xl font-extrabold tracking-wider text-white">
              {SITE_CONFIG.brandName}
            </span>
          </button>

          {/* Zona 2: 5 enlaces principales */}
          <nav
            className="hidden items-center gap-7 text-sm font-medium md:flex"
            aria-label="Navegación principal"
          >
            <button
              type="button"
              onClick={() => onScrollToSection('inicio')}
              className={`transition-colors whitespace-nowrap shrink-0 ${
                activeView === 'home' ? 'text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Inicio
            </button>
            <button
              type="button"
              onClick={() => onScrollToSection('torneos')}
              className="text-slate-400 transition-colors hover:text-white whitespace-nowrap shrink-0"
            >
              Torneos
            </button>
            <button
              type="button"
              onClick={() => onNavigateView('my-tournaments')}
              className={`inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${
                activeView === 'my-tournaments'
                  ? 'text-sky-400'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <span>Mis torneos</span>
              {user && enrolledCount > 0 && (
                <span className="font-mono-num text-xs font-bold text-sky-400">
                  ({enrolledCount})
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => onNavigateView('squads')}
              className={`transition-colors whitespace-nowrap shrink-0 ${
                activeView === 'squads' ? 'text-sky-400' : 'text-slate-400 hover:text-white'
              }`}
            >
              Escuadras
            </button>
            <button
              type="button"
              onClick={() => onNavigateView('profile')}
              className={`transition-colors whitespace-nowrap shrink-0 ${
                activeView === 'profile' ? 'text-sky-400' : 'text-slate-400 hover:text-white'
              }`}
            >
              Mi perfil
            </button>
          </nav>

          {/* Zona 3: 1 acción principal */}
          <div className="flex items-center shrink-0">
            {user ? (
              <button
                type="button"
                onClick={() => onNavigateView('profile')}
                className="inline-flex min-h-[40px] items-center gap-2.5 rounded-xl border border-sky-400/[0.2] bg-sky-500/[0.08] py-1 pl-1.5 pr-3 text-left transition-colors hover:border-sky-300/40 whitespace-nowrap shrink-0"
              >
                <PlayerAvatar
                  name={user.name}
                  avatarUrl={user.avatarUrl}
                  accentColor={user.accentColor}
                  size="sm"
                />
                <span className="max-w-[110px] truncate text-xs font-semibold text-white sm:max-w-[150px]">
                  {user.name}
                </span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onOpenAuth}
                className="inline-flex min-h-[40px] items-center justify-center rounded-xl bg-gradient-to-r from-[#1D7AFC] to-[#0284C7] px-4 text-xs font-extrabold tracking-wider text-white transition-all hover:brightness-110 whitespace-nowrap shrink-0"
              >
                INGRESAR
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Contenido principal */}
      <main>{children}</main>

      {/* Navegación inferior táctil para teléfonos Android (5 destinos exactos) */}
      <nav
        className="fixed inset-x-0 bottom-0 z-40 border-t border-sky-400/[0.12] bg-[#050A15]/96 md:hidden pb-safe"
        aria-label="Navegación móvil"
      >
        <div className="grid h-[60px] grid-cols-5 items-center">
          <button
            type="button"
            onClick={() => onScrollToSection('inicio')}
            className={`flex min-h-[46px] flex-col items-center justify-center gap-1 transition-colors ${
              activeView === 'home' ? 'text-sky-400' : 'text-slate-400 hover:text-slate-100'
            }`}
          >
            <Home className="h-5 w-5" />
            <span className="text-[10px] font-medium leading-none">Inicio</span>
          </button>

          <button
            type="button"
            onClick={() => onScrollToSection('torneos')}
            className="flex min-h-[46px] flex-col items-center justify-center gap-1 text-slate-400 transition-colors hover:text-slate-100"
          >
            <Trophy className="h-5 w-5" />
            <span className="text-[10px] font-medium leading-none">Torneos</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigateView('my-tournaments')}
            className={`relative flex min-h-[46px] flex-col items-center justify-center gap-1 transition-colors ${
              activeView === 'my-tournaments'
                ? 'text-sky-400'
                : 'text-slate-400 hover:text-slate-100'
            }`}
          >
            <Award className="h-5 w-5" />
            <span className="text-[10px] font-medium leading-none whitespace-nowrap">
              Mis torneos
            </span>
            {user && enrolledCount > 0 && (
              <span className="absolute right-2.5 top-1 font-mono-num text-[10px] font-bold text-sky-400">
                {enrolledCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => onNavigateView('squads')}
            className={`flex min-h-[46px] flex-col items-center justify-center gap-1 transition-colors ${
              activeView === 'squads' ? 'text-sky-400' : 'text-slate-400 hover:text-slate-100'
            }`}
          >
            <Shield className="h-5 w-5" />
            <span className="text-[10px] font-medium leading-none">Escuadras</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigateView('profile')}
            className={`flex min-h-[46px] flex-col items-center justify-center gap-1 transition-colors ${
              activeView === 'profile' ? 'text-sky-400' : 'text-slate-400 hover:text-slate-100'
            }`}
          >
            <User className="h-5 w-5" />
            <span className="text-[10px] font-medium leading-none">Mi perfil</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
