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
  getRulesAcceptedPreference,
  setRulesAcceptedPreference,
  signInWithGooglePreview,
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

  const [hasAcceptedRules, setHasAcceptedRules] = useState<boolean>(() =>
    getRulesAcceptedPreference()
  );
  const [rulesModalOpen, setRulesModalOpen] = useState<boolean>(
    () => !getRulesAcceptedPreference()
  );
  const [rulesModalMandatory, setRulesModalMandatory] = useState<boolean>(
    () => !getRulesAcceptedPreference()
  );

  const [user, setUser] = useState<AuthUser | null>(null);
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

  const openAuthFor = useCallback(
    (action: PostAuthAction, hint?: string) => {
      setPostAuthAction(action);
      setAuthContextHint(hint ?? null);

      if (!hasAcceptedRules) {
        setRulesModalMandatory(true);
        setRulesModalOpen(true);
        return;
      }

      setAuthOpen(true);
    },
    [hasAcceptedRules]
  );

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

  const finalizeAuthenticatedSession = useCallback(
    async (composioUserId: string, provider: OAuthProvider) => {
      const baseUser = await signInWithGooglePreview();

      try {
        const inboxData = await postComposioBridge({
          action: 'fetch_emails',
          provider,
          userId: composioUserId,
          maxResults: 10,
        });
        console.log(`Bandeja de entrada (${provider}):`, inboxData);
      } catch (err) {
        console.error('Error al consultar bandeja en Composio:', err);
      }

      const nextUser: AuthUser = {
        ...baseUser,
        id: composioUserId,
      };
      setUser(nextUser);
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

  useEffect(() => {
    const checkPendingComposioConnection = async () => {
      const pendingUserId = localStorage.getItem('composio_pending_auth');
      const pendingProvider =
        (localStorage.getItem('composio_pending_provider') as OAuthProvider) || 'gmail';
      if (!pendingUserId || user) return;

      try {
        const data = await postComposioBridge({
          action: 'status',
          userId: pendingUserId,
        });
        const items = Array.isArray(data.items) ? data.items : [];
        const activeAccount = items.find(
          (item: { status?: string }) => item.status === 'ACTIVE'
        );

        if (activeAccount) {
          setIsAuthLoading(false);
          await finalizeAuthenticatedSession(pendingUserId, pendingProvider);
        }
      } catch (err) {
        console.error('Error verificando estado de Composio:', err);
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
      window.removeEventListener('focus', handleVisibilityOrFocus);
      document.removeEventListener('visibilitychange', handleVisibilityOrFocus);
    };
  }, [user, finalizeAuthenticatedSession]);

  const handleContinueWithProvider = useCallback(
    async (provider: OAuthProvider) => {
      if (!hasAcceptedRules || !isInviteAuthorized) return;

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
      }
    },
    [hasAcceptedRules, isInviteAuthorized]
  );

  const handleSignOut = useCallback(async () => {
    await signOutPreview();
    localStorage.removeItem('composio_pending_auth');
    localStorage.removeItem('composio_pending_provider');
    setUser(null);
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
            avatarUrl: user.avatarUrl,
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
                avatarUrl: user.avatarUrl,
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
