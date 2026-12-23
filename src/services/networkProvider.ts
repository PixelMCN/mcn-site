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

/**
 * Contract implemented by both MockNetworkProvider and ApiNetworkProvider.
 * Keeps presentation components decoupled from Paper/Spigot, Plan, LuckPerms,
 * PlaceholderAPI, or custom REST backend details.
 */
export interface MinecraftNetworkProvider {
  readonly source: 'mock' | 'live';
  getNetworkStatus(scenario?: PreviewScenario): Promise<DataEnvelope<NetworkStatus>>;
  getGameModes(): Promise<DataEnvelope<GameModeRealm[]>>;
  getRealmStatuses(scenario?: PreviewScenario): Promise<DataEnvelope<RealmStatusRow[]>>;
  getLeaderboard(
    query: LeaderboardQuery,
    scenario?: PreviewScenario
  ): Promise<DataEnvelope<LeaderboardResult>>;
  getPlayerProfile(username: string): Promise<DataEnvelope<PlayerProfile | null>>;
  getEvents(scenario?: PreviewScenario): Promise<DataEnvelope<ServerEvent[]>>;
  getChangelog(): Promise<DataEnvelope<ChangelogEntry[]>>;
  getVoteSites(): Promise<DataEnvelope<VoteSite[]>>;
  getCommunityMeters(): Promise<DataEnvelope<CommunityMeter[]>>;
  submitSupportRequest(
    payload: SupportRequestPayload
  ): Promise<DataEnvelope<SupportSubmissionResult>>;
}
