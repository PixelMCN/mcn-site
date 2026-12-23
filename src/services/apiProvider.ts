import { NETWORK_CONFIG } from '../config/network';
import type {
  ChangelogEntry,
  CommunityMeter,
  DataEnvelope,
  GameModeRealm,
  LeaderboardQuery,
  LeaderboardResult,
  NetworkStatus,
  PlayerProfile,
  PreviewScenario,
  RealmStatusRow,
  ServerEvent,
  SupportRequestPayload,
  SupportSubmissionResult,
  VoteSite,
} from '../types/minecraft';
import type { MinecraftNetworkProvider } from './networkProvider';

/**
 * REST adapter skeleton for future live integrations:
 * - Paper / Spigot / Velocity status proxy
 * - Plan Player Analytics API
 * - PlaceholderAPI bridge
 * - LuckPerms group/prefix API
 *
 * Credentials and API keys must remain on the backend service, never in Vite env vars.
 */
export class ApiNetworkProvider implements MinecraftNetworkProvider {
  readonly source = 'live' as const;
  private readonly baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl.replace(/\/+$/, '');
  }

  private async request<T>(path: string, init?: RequestInit): Promise<DataEnvelope<T>> {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), NETWORK_CONFIG.requestTimeoutMs);

    try {
      const response = await fetch(`${this.baseUrl}${path}`, {
        ...init,
        signal: controller.signal,
        headers: {
          Accept: 'application/json',
          ...(init?.body ? { 'Content-Type': 'application/json' } : {}),
          ...init?.headers,
        },
      });
      if (!response.ok) {
        throw new Error(`Network API returned HTTP ${response.status}`);
      }
      const payload = (await response.json()) as T;
      return {
        data: payload,
        source: 'live',
        fetchedAt: new Date().toISOString(),
      };
    } finally {
      window.clearTimeout(timer);
    }
  }

  getNetworkStatus(_scenario?: PreviewScenario): Promise<DataEnvelope<NetworkStatus>> {
    return this.request<NetworkStatus>('/status');
  }

  getGameModes(): Promise<DataEnvelope<GameModeRealm[]>> {
    return this.request<GameModeRealm[]>('/modes');
  }

  getRealmStatuses(_scenario?: PreviewScenario): Promise<DataEnvelope<RealmStatusRow[]>> {
    return this.request<RealmStatusRow[]>('/realms');
  }

  getLeaderboard(
    query: LeaderboardQuery,
    _scenario?: PreviewScenario
  ): Promise<DataEnvelope<LeaderboardResult>> {
    const params = new URLSearchParams();
    if (query.realm && query.realm !== 'All Realms') params.set('realm', query.realm);
    if (query.sortBy) params.set('sortBy', query.sortBy);
    if (query.sortDir) params.set('sortDir', query.sortDir);
    if (query.page) params.set('page', String(query.page));
    if (query.pageSize) params.set('pageSize', String(query.pageSize));
    const qs = params.toString();
    return this.request<LeaderboardResult>(`/leaderboards${qs ? `?${qs}` : ''}`);
  }

  getPlayerProfile(username: string): Promise<DataEnvelope<PlayerProfile | null>> {
    return this.request<PlayerProfile | null>(`/players/${encodeURIComponent(username)}`);
  }

  getEvents(_scenario?: PreviewScenario): Promise<DataEnvelope<ServerEvent[]>> {
    return this.request<ServerEvent[]>('/events');
  }

  getChangelog(): Promise<DataEnvelope<ChangelogEntry[]>> {
    return this.request<ChangelogEntry[]>('/changelog');
  }

  getVoteSites(): Promise<DataEnvelope<VoteSite[]>> {
    return this.request<VoteSite[]>('/votes');
  }

  getCommunityMeters(): Promise<DataEnvelope<CommunityMeter[]>> {
    return this.request<CommunityMeter[]>('/community/meters');
  }

  submitSupportRequest(
    payload: SupportRequestPayload
  ): Promise<DataEnvelope<SupportSubmissionResult>> {
    return this.request<SupportSubmissionResult>('/support/requests', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }
}
