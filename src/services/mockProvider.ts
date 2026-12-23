import { NETWORK_CONFIG } from '../config/network';
import { REALMS_CATALOG, VOTE_SITES } from '../data/siteContent';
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
 * Fallback provider used when VITE_API_BASE_URL is not configured.
 * Live metrics (player counts, TPS, rankings, schedules, patch notes) deliberately return
 * neutral unavailable/empty states so fabricated data is never presented as real to visitors.
 */
const nowIso = () => new Date().toISOString();

export class MockNetworkProvider implements MinecraftNetworkProvider {
  readonly source = 'mock' as const;

  async getNetworkStatus(_scenario?: PreviewScenario): Promise<DataEnvelope<NetworkStatus>> {
    return {
      source: 'mock',
      fetchedAt: nowIso(),
      data: {
        state: 'unavailable',
        host: NETWORK_CONFIG.serverHost,
        javaSupported: true,
        bedrockSupported: NETWORK_CONFIG.bedrockConfiguredInReference,
        bedrockPort: NETWORK_CONFIG.bedrockPort,
        versionRange: NETWORK_CONFIG.referenceVersionRange,
        onlinePlayers: null,
        maxPlayers: null,
        tps: null,
      },
    };
  }

  async getGameModes(): Promise<DataEnvelope<GameModeRealm[]>> {
    return {
      source: 'mock',
      fetchedAt: nowIso(),
      data: REALMS_CATALOG,
    };
  }

  async getRealmStatuses(_scenario?: PreviewScenario): Promise<DataEnvelope<RealmStatusRow[]>> {
    return {
      source: 'mock',
      fetchedAt: nowIso(),
      data: [],
    };
  }

  async getLeaderboard(
    query: LeaderboardQuery,
    _scenario?: PreviewScenario
  ): Promise<DataEnvelope<LeaderboardResult>> {
    return {
      source: 'mock',
      fetchedAt: nowIso(),
      data: {
        items: [],
        total: 0,
        page: 1,
        pageSize: query.pageSize ?? 10,
        availableRealms: ['All Realms', 'Survival SMP', 'Maze Dungeons', 'Skyblock', 'PvP Arena'],
      },
    };
  }

  async getPlayerProfile(_username: string): Promise<DataEnvelope<PlayerProfile | null>> {
    return {
      source: 'mock',
      fetchedAt: nowIso(),
      data: null,
    };
  }

  async getEvents(_scenario?: PreviewScenario): Promise<DataEnvelope<ServerEvent[]>> {
    return {
      source: 'mock',
      fetchedAt: nowIso(),
      data: [],
    };
  }

  async getChangelog(): Promise<DataEnvelope<ChangelogEntry[]>> {
    return {
      source: 'mock',
      fetchedAt: nowIso(),
      data: [],
    };
  }

  async getVoteSites(): Promise<DataEnvelope<VoteSite[]>> {
    return {
      source: 'mock',
      fetchedAt: nowIso(),
      data: VOTE_SITES,
    };
  }

  async getCommunityMeters(): Promise<DataEnvelope<CommunityMeter[]>> {
    return {
      source: 'mock',
      fetchedAt: nowIso(),
      data: [],
    };
  }

  async submitSupportRequest(
    _payload: SupportRequestPayload
  ): Promise<DataEnvelope<SupportSubmissionResult>> {
    // Live ticket endpoint is not connected yet; surface a truthful error instead of faking delivery.
    throw new Error(
      'Online support submission is temporarily unavailable. Please reach out on Discord once available, or try again later.'
    );
  }
}
