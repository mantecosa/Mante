/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AppShell } from './components/AppShell';
import { Footer, type FooterInfoTopic } from './components/Footer';
import type { OAuthProvider } from './components/GoogleAuthModal';
import { HeroSection } from './components/HeroSection';
import { LiveBroadcastSection } from './components/LiveBroadcastSection';
import { PartnersSponsorsSection } from './components/PartnersSponsorsSection';
import { PastTournamentsSection } from './components/PastTournamentsSection';
import { SponsorsMarqueeSection } from './components/SponsorsMarqueeSection';
import { TournamentCountdownsSection } from './components/TournamentCountdownsSection';
import { TrophiesChampionshipsSection } from './components/TrophiesChampionshipsSection';
import { VanguardXSection } from './components/VanguardXSection';
import { WelcomeRulesModal } from './components/WelcomeRulesModal';
import { DEMO_SIMULATED_TEAMMATES, normalizeTeamCode } from './data/demoData';
import {
  fetchHomeBundle,
  setRulesAcceptedPreference,
  signOutPreview,
  type HomeBundle,
} from './services/arenaService';
import type {
  AppRouteView,
  AuthUser,
  SoloRegistration,
  UpcomingTournament,
  UserSquad,
} from './types/domain';

const GoogleAuthModal = lazy(() =>
  import('./components/GoogleAuthModal').then((m) => ({ default: m.GoogleAuthModal }))
);
const HelpCenterModal = lazy(() =>
  import('./components/HelpCenterModal').then((m) => ({ default: m.HelpCenterModal }))
);
const InfoModal = lazy(() =>
  import('./components/InfoModal').then((m) => ({ default: m.InfoModal }))
);
const SoloRegisterModal = lazy(() =>
  import('./components/SoloRegisterModal').then((m) => ({ default: m.SoloRegisterModal }))
);
const SquadEnrollModal = lazy(() =>
  import('./components/SquadEnrollModal').then((m) => ({ default: m.SquadEnrollModal }))
);
const MyTournamentsView = lazy(() =>
  import('./views/MyTournamentsView').then((m) => ({ default: m.MyTournamentsView }))
);
const PlayerPanelView = lazy(() =>
  import('./views/PlayerPanelView').then((m) => ({ default: m.PlayerPanelView }))
);
const SquadInviteView = lazy(() =>
  import('./views/SquadInviteView').then((m) => ({ default: m.SquadInviteView }))
);

type PostAuthAction =
  | 'profile'
  | 'squads'
  | 'my-tournaments'
  | 'open-squad-modal'
  | 'open-solo-modal';

const COMPOSIO_FUNCTION_URL = '/.netlify/functions/composio';
const PLAYER_STORAGE_KEY = 'mante_player_profile_v1';

function loadSavedPlayer(): AuthUser | null {
  try {
    const raw = localStorage.getItem(PLAYER_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AuthUser;
    if (parsed && typeof parsed.id === 'string' && typeof parsed.name === 'string') {
      return { ...parsed, avatarUrl: undefined };
    }
    return null;
  } catch {
    return null;
  }
}

function savePlayerToBrowser(player: AuthUser | null) {
  try {
    if (!player) {
      localStorage.removeItem(PLAYER_STORAGE_KEY);
      return;
    }
    const cleanProfile: AuthUser = {
      ...player,
      avatarUrl: undefined,
    };
    localStorage.setItem(PLAYER_STORAGE_KEY, JSON.stringify(cleanProfile));
  } catch {
    // Ignorar si el navegador bloquea storage
  }
}

function hasPendingOAuthSession(): boolean {
  try {
    return Boolean(localStorage.getItem('composio_pending_auth'));
  } catch {
    return false;
  }
}

async function postComposioBridge(payload: Record<string, unknown>): Promise<Record<string, unknown>> {
  const res = await fetch(COMPOSIO_FUNCTION_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const rawText = await res.text();
  let data: Record<string, unknown> = {};
  try {
    data = rawText ? (JSON.parse(rawText) as Record<string, unknown>) : {};
  } catch {
    throw new Error(`Respuesta inválida (${res.status}): ${rawText.slice(0, 120)}`);
  }

  if (!res.ok) {
    const errField = data?.error;
    const nestedMessage =
      typeof errField === 'object' && errField !== null && 'message' in errField
        ? String((errField as { message?: unknown }).message)
        : typeof errField === 'string'
          ? errField
          : null;

    throw new Error(
      nestedMessage ||
        (data?.message ? String(data.message) : null) ||
        `HTTP ${res.status}: ${rawText.slice(0, 180)}`
    );
  }

  return data;
}

export default function App() {
  const [bundle, setBundle] = useState<HomeBundle | null>(null);
  const [squads, setSquads] = useState<UserSquad[]>([]);
  const [activeView, setActiveView] = useState<AppRouteView>('home');

  const [hasAcceptedRules, setHasAcceptedRules] = useState<boolean>(true);
  const [rulesModalOpen, setRulesModalOpen] = useState<boolean>(false);
  const [rulesModalMandatory, setRulesModalMandatory] = useState<boolean>(false);

  const [user, setUser] = useState<AuthUser | null>(() => loadSavedPlayer());
  const [isVerifyingReturn, setIsVerifyingReturn] = useState<boolean>(() =>
    !loadSavedPlayer() && hasPendingOAuthSession()
  );
  const [pendingSetupAuth, setPendingSetupAuth] = useState<{
    userId: string;
    provider: OAuthProvider;
  } | null>(null);
  const [nicknameInput, setNicknameInput] = useState('');
  const [nicknameError, setNicknameError] = useState<string | null>(null);

  const [isInviteAuthorized, setIsInviteAuthorized] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [authContextHint, setAuthContextHint] = useState<string | null>(null);
  const [isAuthLoading, setIsAuthLoading] = useState(false);
  const [postAuthAction, setPostAuthAction] = useState<PostAuthAction>('profile');

  const [squadModalOpen, setSquadModalOpen] = useState(false);
  const [soloRegistration, setSoloRegistration] = useState<SoloRegistration | null>(null);
  const [soloModalOpen, setSoloModalOpen] = useState(false);
  const [infoTopic, setInfoTopic] = useState<FooterInfoTopic | null>(null);
  const [helpCenterOpen, setHelpCenterOpen] = useState(false);

  useEffect(() => {
    void fetchHomeBundle().then((data) => {
      setBundle(data);
      setSquads(data.existingSquads);
    });
  }, []);

  const squadTournament = useMemo(() => {
    return bundle?.upcomingTournaments.find((t) => t.modeKey === 'squad') ?? null;
  }, [bundle]);

  const soloTournament = useMemo(() => {
    return bundle?.upcomingTournaments.find((t) => t.modeKey === 'solo') ?? null;
  }, [bundle]);

  const userSquad = useMemo(() => {
    if (!user) return null;
    return squads.find((s) => s.members.some((m) => m.playerId === user.id)) ?? null;
  }, [squads, user]);

  const enrolledCount = (userSquad ? 1 : 0) + (soloRegistration ? 1 : 0);

  const scrollTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (scrollTimerRef.current !== null) {
        window.clearTimeout(scrollTimerRef.current);
      }
    };
  }, []);

  const scrollToHomeSection = useCallback((sectionId: string) => {
    setActiveView('home');
    if (scrollTimerRef.current !== null) {
      window.clearTimeout(scrollTimerRef.current);
    }
    scrollTimerRef.current = window.setTimeout(() => {
      if (sectionId === 'inicio') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 40);
  }, []);

  const handleScrollToTournaments = useCallback(() => {
    scrollToHomeSection('torneos');
  }, [scrollToHomeSection]);

  const handleScrollToHistory = useCallback(() => {
    scrollToHomeSection('historial');
  }, [scrollToHomeSection]);

  const handleOpenHelpCenter = useCallback(() => {
    setHelpCenterOpen(true);
  }, []);

  const handleOpenChannelInfo = useCallback((platform: 'Twitch') => {
    setInfoTopic(platform);
  }, []);

  const navigateView = useCallback((view: AppRouteView) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openAuthFor = useCallback((action: PostAuthAction, hint?: string) => {
    setPostAuthAction(action);
    setAuthContextHint(hint ?? null);
    setAuthOpen(true);
  }, []);

  const handleAcceptWelcomeRules = useCallback(() => {
    setRulesAcceptedPreference(true);
    setHasAcceptedRules(true);
    setRulesModalOpen(false);
    setRulesModalMandatory(false);
  }, []);

  const handleOpenRulesReview = useCallback(() => {
    setRulesModalMandatory(false);
    setRulesModalOpen(true);
  }, []);

  const handleFooterInfoTopic = useCallback(
    (topic: FooterInfoTopic) => {
      if (topic === 'Reglamento') {
        handleOpenRulesReview();
        return;
      }
      setInfoTopic(topic);
    },
    [handleOpenRulesReview]
  );

  const handleHeroPrimaryAction = useCallback(() => {
    if (!user) {
      openAuthFor(
        'profile',
        'Registrate gratis con Gmail u Outlook para crear tu perfil de jugador.'
      );
      return;
    }
    navigateView('profile');
  }, [user, openAuthFor, navigateView]);

  const handleSelectTournamentCard = useCallback(
    (tournament: UpcomingTournament) => {
      if (tournament.modeKey === 'squad') {
        if (!user) {
          openAuthFor(
            'open-squad-modal',
            'Iniciá sesión con Gmail u Outlook para unirte con un código de equipo o crear tu propia escuadra.'
          );
          return;
        }
        if (userSquad) {
          navigateView('squads');
        } else {
          setSquadModalOpen(true);
        }
        return;
      }

      if (!user) {
        openAuthFor(
          'open-solo-modal',
          'Iniciá sesión con Gmail u Outlook para completar tu inscripción individual en el Torneo Solitario.'
        );
        return;
      }
      setSoloModalOpen(true);
    },
    [user, userSquad, openAuthFor, navigateView]
  );

  const completePlayerProfile = useCallback(
    (composioUserId: string, provider: OAuthProvider, chosenName: string) => {
      const cleanName = chosenName.trim();
      const nextUser: AuthUser = {
        id: composioUserId,
        name: cleanName,
        email:
          provider === 'outlook'
            ? `${cleanName.toLowerCase().replace(/\s+/g, '')}@outlook.com`
            : `${cleanName.toLowerCase().replace(/\s+/g, '')}@gmail.com`,
        avatarUrl: undefined,
        accentColor: '#F97316',
        providerLabel: provider === 'outlook' ? 'Outlook' : 'Gmail',
      } as AuthUser;

      savePlayerToBrowser(nextUser);
      setUser(nextUser);
      setPendingSetupAuth(null);
      setIsVerifyingReturn(false);
      setNicknameInput('');
      setNicknameError(null);
      setAuthOpen(false);
      setAuthContextHint(null);
      localStorage.removeItem('composio_pending_auth');
      localStorage.removeItem('composio_pending_provider');

      if (postAuthAction === 'open-squad-modal') {
        setSquadModalOpen(true);
      } else if (postAuthAction === 'open-solo-modal') {
        setSoloModalOpen(true);
      } else {
        navigateView(postAuthAction);
      }
    },
    [postAuthAction, navigateView]
  );

  const finalizeAuthenticatedSession = useCallback(
    async (composioUserId: string, provider: OAuthProvider) => {
      try {
        await postComposioBridge({
          action: 'fetch_emails',
          provider,
          userId: composioUserId,
          maxResults: 5,
        });
      } catch (err) {
        console.error('Error al consultar bandeja en Composio:', err);
      }

      const existing = loadSavedPlayer();
      if (existing && existing.id === composioUserId && existing.name) {
        completePlayerProfile(composioUserId, provider, existing.name);
        return;
      }

      setAuthOpen(false);
      setAuthContextHint(null);
      setIsVerifyingReturn(false);
      localStorage.removeItem('composio_pending_auth');
      localStorage.removeItem('composio_pending_provider');
      setPendingSetupAuth({ userId: composioUserId, provider });
    },
    [completePlayerProfile]
  );

  const handleConfirmNickname = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (!pendingSetupAuth) return;
      const trimmed = nicknameInput.trim();
      if (trimmed.length < 3) {
        setNicknameError('Ingresá un nombre de jugador de al menos 3 caracteres.');
        return;
      }
      completePlayerProfile(pendingSetupAuth.userId, pendingSetupAuth.provider, trimmed);
    },
    [pendingSetupAuth, nicknameInput, completePlayerProfile]
  );

  useEffect(() => {
    let isCancelled = false;

    const checkPendingComposioConnection = async () => {
      const pendingUserId = localStorage.getItem('composio_pending_auth');
      const pendingProvider =
        (localStorage.getItem('composio_pending_provider') as OAuthProvider) || 'gmail';
      if (!pendingUserId || user || pendingSetupAuth) {
        setIsVerifyingReturn(false);
        return;
      }

      setIsVerifyingReturn(true);
      try {
        const data = await postComposioBridge({
          action: 'status',
          userId: pendingUserId,
        });
        if (isCancelled) return;

        const items = Array.isArray(data.items) ? data.items : [];
        const activeAccount = items.find(
          (item: { status?: string }) => item.status === 'ACTIVE'
        );

        if (activeAccount) {
          setIsAuthLoading(false);
          await finalizeAuthenticatedSession(pendingUserId, pendingProvider);
        } else {
          setIsVerifyingReturn(false);
        }
      } catch (err) {
        console.error('Error verificando estado de Composio:', err);
        if (!isCancelled) setIsVerifyingReturn(false);
      }
    };

    const handleVisibilityOrFocus = () => {
      if (document.visibilityState === 'visible') {
        void checkPendingComposioConnection();
      }
    };

    window.addEventListener('focus', handleVisibilityOrFocus);
    document.addEventListener('visibilitychange', handleVisibilityOrFocus);
    void checkPendingComposioConnection();

    return () => {
      isCancelled = true;
      window.removeEventListener('focus', handleVisibilityOrFocus);
      document.removeEventListener('visibilitychange', handleVisibilityOrFocus);
    };
  }, [user, pendingSetupAuth, finalizeAuthenticatedSession]);

  const handleContinueWithProvider = useCallback(
    async (provider: OAuthProvider) => {
      if (!isInviteAuthorized) return;

      setIsAuthLoading(true);
      try {
        const composioUserId = `player_${Date.now()}`;
        localStorage.setItem('composio_user_id', composioUserId);

        const data = await postComposioBridge({
          action: 'connect',
          provider,
          userId: composioUserId,
          callbackUrl: window.location.href,
        });

        const authUrl = (data.redirect_url || data.redirectUrl) as string | undefined;
        if (!authUrl) {
          throw new Error('Composio no devolvió URL de redirección.');
        }

        localStorage.setItem('composio_pending_auth', composioUserId);
        localStorage.setItem('composio_pending_provider', provider);
        setIsVerifyingReturn(true);
        setAuthContextHint(
          `Completá el inicio de sesión en ${
            provider === 'gmail' ? 'Google' : 'Outlook'
          } y volvé a esta pestaña.`
        );

        const popup = window.open(authUrl, '_blank');
        if (!popup || popup.closed || typeof popup.closed === 'undefined') {
          window.location.href = authUrl;
        }
      } catch (error) {
        const msg = error instanceof Error ? error.message : String(error);
        console.error('Error conectando con Composio:', error);
        setAuthContextHint(`Error al conectar con Composio: ${msg}`);
        setIsAuthLoading(false);
        setIsVerifyingReturn(false);
      }
    },
    [isInviteAuthorized]
  );

  const handleSignOut = useCallback(async () => {
    await signOutPreview();
    savePlayerToBrowser(null);
    localStorage.removeItem('composio_pending_auth');
    localStorage.removeItem('composio_pending_provider');
    setUser(null);
    setPendingSetupAuth(null);
    setIsVerifyingReturn(false);
    setIsInviteAuthorized(false);
    setSquadModalOpen(false);
    setSoloRegistration(null);
    setSoloModalOpen(false);
    navigateView('home');
  }, [navigateView]);

  const isPlayerAlreadyInSquad = useCallback(
    (playerId: string) => squads.some((s) => s.members.some((m) => m.playerId === playerId)),
    [squads]
  );

  const handleCreateSquad = useCallback(
    (payload: { name: string; country: string; teamCode: string }): UserSquad | null => {
      if (!user || !squadTournament || isPlayerAlreadyInSquad(user.id)) return null;

      const normalizedCode = normalizeTeamCode(payload.teamCode);
      const duplicateCode = squads.some(
        (s) =>
          s.tournamentId === squadTournament.id &&
          normalizeTeamCode(s.teamCode) === normalizedCode
      );
      if (duplicateCode) return null;

      const newSquad: UserSquad = {
        id: `sq-${Date.now()}`,
        tournamentId: squadTournament.id,
        name: payload.name,
        country: payload.country,
        captainId: user.id,
        teamCode: normalizedCode,
        maxMembers: 4,
        createdAtLabel: 'Recién creada',
        members: [
          {
            playerId: user.id,
            name: user.name,
            country: payload.country,
            avatarUrl: undefined,
            accentColor: user.accentColor,
            role: 'captain',
            slotStatus: 'Ocupado',
          },
        ],
      };

      setSquads((prev) => [newSquad, ...prev]);
      return newSquad;
    },
    [user, squadTournament, squads, isPlayerAlreadyInSquad]
  );

  const handleJoinExistingSquad = useCallback(
    (payload: { squadId: string; country: string }) => {
      if (!user || isPlayerAlreadyInSquad(user.id)) return;

      setSquads((prev) =>
        prev.map((s) => {
          if (s.id !== payload.squadId || s.members.length >= s.maxMembers) return s;
          return {
            ...s,
            members: [
              ...s.members,
              {
                playerId: user.id,
                name: user.name,
                country: payload.country,
                avatarUrl: undefined,
                accentColor: user.accentColor,
                role: 'member' as const,
                slotStatus: 'Ocupado' as const,
              },
            ],
          };
        })
      );
    },
    [user, isPlayerAlreadyInSquad]
  );

  const handleDissolveOrLeaveSquad = useCallback(() => {
    if (!user || !userSquad) return;
    if (userSquad.captainId === user.id) {
      setSquads((prev) => prev.filter((s) => s.id !== userSquad.id));
    } else {
      setSquads((prev) =>
        prev.map((s) =>
          s.id === userSquad.id
            ? { ...s, members: s.members.filter((m) => m.playerId !== user.id) }
            : s
        )
      );
    }
  }, [user, userSquad]);

  const handleSimulateTeammateJoin = useCallback(() => {
    if (!user || !userSquad || userSquad.captainId !== user.id) return;
    if (userSquad.members.length >= userSquad.maxMembers) return;

    const nextCandidate = DEMO_SIMULATED_TEAMMATES.find(
      (mate) => !isPlayerAlreadyInSquad(mate.playerId)
    );
    if (!nextCandidate) return;

    setSquads((prev) =>
      prev.map((s) => {
        if (s.id !== userSquad.id || s.members.length >= s.maxMembers) return s;
        return {
          ...s,
          members: [
            ...s.members,
            {
              playerId: nextCandidate.playerId,
              name: nextCandidate.name,
              country: nextCandidate.country,
              accentColor: nextCandidate.accentColor,
              role: 'member' as const,
              slotStatus: 'Ocupado' as const,
            },
          ],
        };
      })
    );
  }, [user, userSquad, isPlayerAlreadyInSquad]);

  const handleRemoveDemoTeammate = useCallback(
    (playerId: string) => {
      if (!user || !userSquad || userSquad.captainId !== user.id) return;
      setSquads((prev) =>
        prev.map((s) =>
          s.id === userSquad.id
            ? { ...s, members: s.members.filter((m) => m.playerId !== playerId) }
            : s
        )
      );
    },
    [user, userSquad]
  );

  const handleSubmitSolo = useCallback(
    (payload: { freeFireId: string; country: string }) => {
      if (!user || !soloTournament) return;
      setSoloRegistration({
        id: `solo-${Date.now()}`,
        tournamentId: soloTournament.id,
        userId: user.id,
        playerName: user.name,
        freeFireId: payload.freeFireId,
        country: payload.country,
        status: 'Inscripción confirmada',
        registeredAtLabel: 'Recién registrado',
      });
    },
    [user, soloTournament]
  );

  if (!bundle) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#04070F]">
        <span className="font-display text-3xl font-extrabold tracking-widest text-sky-400">
          COMPOSIO FF
        </span>
      </div>
    );
  }

  return (
    <AppShell
      activeView={activeView}
      user={user}
      enrolledCount={enrolledCount}
      onNavigateView={navigateView}
      onScrollToSection={scrollToHomeSection}
      onOpenAuth={() => openAuthFor('profile')}
    >
      {activeView === 'home' && (
        <>
          <HeroSection
            isAuthenticated={Boolean(user)}
            onPrimaryAction={handleHeroPrimaryAction}
            onScrollToTournaments={handleScrollToTournaments}
          />

          <TournamentCountdownsSection
            tournaments={bundle.upcomingTournaments}
            onSelectTournamentAction={handleSelectTournamentCard}
          />

          <TrophiesChampionshipsSection
            upcomingTournaments={bundle.upcomingTournaments}
            pastTournaments={bundle.pastTournaments}
            onSelectTournamentAction={handleSelectTournamentCard}
            onScrollToHistory={handleScrollToHistory}
          />

          <LiveBroadcastSection onOpenChannelInfo={handleOpenChannelInfo} />

          <SponsorsMarqueeSection sponsors={bundle.sponsors} />

          <PartnersSponsorsSection onOpenHelpCenter={handleOpenHelpCenter} />

          <VanguardXSection />

          <PastTournamentsSection records={bundle.pastTournaments} />

          <Footer
            onOpenInfo={handleFooterInfoTopic}
            onOpenHelpCenter={handleOpenHelpCenter}
          />
        </>
      )}

      {activeView === 'my-tournaments' && (
        <Suspense fallback={<div className="min-h-[60svh]" />}>
          <MyTournamentsView
            user={user}
            tournaments={bundle.upcomingTournaments}
            userSquad={userSquad}
            soloRegistration={soloRegistration}
            onOpenAuth={() => openAuthFor('my-tournaments')}
            onNavigate={navigateView}
            onExploreTournaments={handleScrollToTournaments}
            onCancelSoloDemo={() => setSoloRegistration(null)}
          />
          <Footer
            onOpenInfo={handleFooterInfoTopic}
            onOpenHelpCenter={handleOpenHelpCenter}
          />
        </Suspense>
      )}

      {activeView === 'squads' && (
        <Suspense fallback={<div className="min-h-[60svh]" />}>
          <SquadInviteView
            user={user}
            squadTournamentId={squadTournament?.id ?? 'composio-ff-squads-2026-12-15'}
            userSquad={userSquad}
            allSquads={squads}
            onOpenAuth={() => openAuthFor('squads')}
            onNavigate={navigateView}
            onCreateSquad={handleCreateSquad}
            onJoinExistingSquad={handleJoinExistingSquad}
            onDissolveOrLeaveSquad={handleDissolveOrLeaveSquad}
            onSimulateTeammateJoin={handleSimulateTeammateJoin}
            onRemoveDemoTeammate={handleRemoveDemoTeammate}
          />
          <Footer
            onOpenInfo={handleFooterInfoTopic}
            onOpenHelpCenter={handleOpenHelpCenter}
          />
        </Suspense>
      )}

      {activeView === 'profile' && (
        <Suspense fallback={<div className="min-h-[60svh]" />}>
          <PlayerPanelView
            user={user}
            tournaments={bundle.upcomingTournaments}
            userSquad={userSquad}
            soloRegistration={soloRegistration}
            onOpenAuth={() => openAuthFor('profile')}
            onSignOut={() => void handleSignOut()}
            onNavigate={navigateView}
            onOpenSquadEnroll={() => setSquadModalOpen(true)}
            onOpenSoloModal={() => setSoloModalOpen(true)}
            onOpenRules={handleOpenRulesReview}
          />
          <Footer
            onOpenInfo={handleFooterInfoTopic}
            onOpenHelpCenter={handleOpenHelpCenter}
          />
        </Suspense>
      )}

      <WelcomeRulesModal
        isOpen={rulesModalOpen}
        isMandatory={rulesModalMandatory}
        alreadyAccepted={hasAcceptedRules}
        onAcceptAndContinue={handleAcceptWelcomeRules}
        onCloseReview={() => setRulesModalOpen(false)}
      />

      {isVerifyingReturn && !pendingSetupAuth && !user && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          role="status"
          aria-live="polite"
        >
          <div className="glass-panel flex w-full max-w-sm flex-col items-center rounded-3xl p-7 text-center space-y-4">
            <div className="relative flex h-14 w-14 items-center justify-center">
              <span className="absolute inset-0 animate-spin rounded-full border-2 border-orange-500/25 border-t-orange-500" />
              <span className="font-display text-sm font-extrabold tracking-wider text-orange-400">
                FF
              </span>
            </div>
            <div className="space-y-1">
              <p className="font-display text-xs font-bold tracking-[0.22em] text-orange-400">
                COMPOSIO FF
              </p>
              <h2 className="font-display text-xl font-extrabold text-white">
                VERIFICANDO TU CUENTA
              </h2>
              <p className="text-xs leading-relaxed text-zinc-400">
                Preparando tu perfil de jugador...
              </p>
            </div>
          </div>
        </div>
      )}

      {pendingSetupAuth && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <form
            onSubmit={handleConfirmNickname}
            className="glass-panel relative w-full max-w-md rounded-3xl p-6 sm:p-7 space-y-4"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-orange-500/40 bg-orange-500/15 font-display text-lg font-extrabold text-orange-400">
                FF
              </div>
              <div>
                <p className="font-display text-xs font-bold tracking-[0.2em] text-orange-400">
                  COMPOSIO FF
                </p>
                <h2 className="font-display text-2xl font-extrabold text-white">
                  ELEGÍ TU NOMBRE
                </h2>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-zinc-300">
              Correo verificado correctamente. Ingresá el nombre de jugador con el que vas a aparecer en los torneos:
            </p>

            <input
              type="text"
              maxLength={24}
              autoFocus
              value={nicknameInput}
              onChange={(e) => {
                setNicknameInput(e.target.value);
                if (nicknameError) setNicknameError(null);
              }}
              placeholder="Ej: GhostArg, ViperFF..."
              className="h-12 w-full rounded-xl border border-white/[0.14] bg-black/60 px-4 text-sm text-white placeholder:text-zinc-500 focus:border-orange-500/80 focus:outline-none"
            />

            {nicknameError && (
              <p className="text-xs font-semibold text-red-300">{nicknameError}</p>
            )}

            <button
              type="submit"
              className="flex min-h-[48px] w-full items-center justify-center rounded-2xl bg-gradient-to-r from-orange-500 via-orange-500 to-amber-500 px-5 text-sm font-extrabold tracking-wider text-zinc-950 shadow-[0_14px_30px_-8px_rgba(249,115,22,0.52)] transition-all hover:brightness-105"
            >
              GUARDAR Y ENTRAR
            </button>
          </form>
        </div>
      )}

      <Suspense fallback={null}>
        {authOpen && (
          <GoogleAuthModal
            isOpen={authOpen}
            isLoading={isAuthLoading}
            isInviteAuthorized={isInviteAuthorized}
            contextHint={authContextHint}
            onClose={() => {
              setAuthOpen(false);
              setAuthContextHint(null);
            }}
            onAuthorizeInvite={() => setIsInviteAuthorized(true)}
            onContinueWithProvider={handleContinueWithProvider}
          />
        )}

        {squadModalOpen && (
          <SquadEnrollModal
            isOpen={squadModalOpen}
            tournament={squadTournament}
            allSquads={squads}
            userAlreadyInSquad={Boolean(userSquad)}
            onClose={() => setSquadModalOpen(false)}
            onCreateSquad={handleCreateSquad}
            onJoinSquadById={handleJoinExistingSquad}
            onGoToSquadPanel={() => navigateView('squads')}
          />
        )}

        {soloModalOpen && (
          <SoloRegisterModal
            isOpen={soloModalOpen}
            tournament={soloTournament}
            existingRegistration={soloRegistration}
            onClose={() => setSoloModalOpen(false)}
            onSubmitSolo={handleSubmitSolo}
            onGoToMyTournaments={() => navigateView('my-tournaments')}
          />
        )}

        {helpCenterOpen && (
          <HelpCenterModal isOpen={helpCenterOpen} onClose={() => setHelpCenterOpen(false)} />
        )}

        {infoTopic && <InfoModal topic={infoTopic} onClose={() => setInfoTopic(null)} />}
      </Suspense>
    </AppShell>
  );
}
