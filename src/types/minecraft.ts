export type DataSource = 'mock' | 'live';

export type PreviewScenario = 'normal' | 'empty' | 'error';

export type ServiceState = 'online' | 'maintenance' | 'offline' | 'unavailable';

export interface DataEnvelope<T> {
  data: T;
  source: DataSource;
  fetchedAt: string;
  notice?: string;
}

export interface NetworkStatus {
  state: ServiceState;
  host: string;
  javaSupported: boolean;
  bedrockSupported: boolean;
  bedrockPort: number | null;
  versionRange: string | null;
  onlinePlayers: number | null;
  maxPlayers: number | null;
  tps: number | null;
  regionNote?: string;
}

export type RealmId = 'survival' | 'dungeons' | 'skyblock' | 'pvp' | 'creative' | 'events';

export interface GameModeRealm {
  id: Exclude<RealmId, 'events'>;
  name: string;
  category: 'survival' | 'dungeons' | 'skyblock' | 'pvp' | 'creative';
  summary: string;
  description: string;
  tags: string[];
  state: ServiceState;
  onlinePlayers: number | null;
  maxPlayers: number | null;
  versionLabel: string | null;
  note: string;
  highlights: string[];
  imageKey: 'survival' | 'dungeons' | 'skyblock' | 'pvp' | 'creative';
  imageAlt: string;
}

export interface RealmStatusRow {
  id: RealmId;
  name: string;
  state: ServiceState;
  onlinePlayers: number | null;
  maxPlayers: number | null;
  note: string;
}

/**
 * Designed to map directly onto LuckPerms primary/inherited groups.
 */
export interface LuckPermsGroup {
  name: string;
  displayName: string;
  prefix: string;
  weight: number;
  tone: 'owner' | 'maze' | 'mvp' | 'vip' | 'staff' | 'member';
}

/**
 * Designed to map directly onto Plan Player Analytics snapshots.
 */
export interface PlanAnalyticsSnapshot {
  uuid: string;
  firstJoinIso: string | null;
  lastSeenIso: string | null;
  playtimeHours: number | null;
  sessionCount: number | null;
  activeRealm: string | null;
}

/**
 * PlaceholderAPI key-value map exposed by a future backend bridge.
 */
export type PlaceholderValues = Record<string, string | number | boolean | null>;

export interface PlayerProfile {
  username: string;
  edition: 'java' | 'bedrock';
  primaryGroup: LuckPermsGroup;
  groups: LuckPermsGroup[];
  analytics: PlanAnalyticsSnapshot | null;
  placeholders: PlaceholderValues;
}

export interface LeaderboardEntry {
  rank: number;
  username: string;
  realm: string;
  score: number;
  metricLabel: string;
  rankTone: LuckPermsGroup['tone'];
  /** Placeholder initials/hue used for clearly labeled sample entries. */
  avatarSeed: string;
}

export interface LeaderboardQuery {
  realm?: string;
  sortBy?: 'rank' | 'score' | 'realm';
  sortDir?: 'asc' | 'desc';
  page?: number;
  pageSize?: number;
}

export interface LeaderboardResult {
  items: LeaderboardEntry[];
  total: number;
  page: number;
  pageSize: number;
  availableRealms: string[];
}

export interface ServerEvent {
  id: string;
  title: string;
  eyebrow: string;
  startsAtIso: string;
  scheduleLabel: string;
  summary: string;
  tags: string[];
}

export interface ChangelogItem {
  type: 'Added' | 'Fixed' | 'Changed';
  tone: 'vip' | 'mvp' | 'maze';
  text: string;
}

export interface ChangelogEntry {
  id: string;
  isoDate: string;
  day: string;
  month: string;
  title: string;
  items: ChangelogItem[];
}

export interface VoteSite {
  id: string;
  index: string;
  name: string;
  rewardSummary: string;
  url: string | null;
  defaultClaimed: boolean;
}

export interface CommunityMeter {
  id: string;
  title: string;
  note: string;
  currentLabel: string;
  unitLabel: string;
  percent: number;
  tone: 'gold' | 'emerald' | 'diamond';
  iconKind: 'host' | 'vote' | 'event';
}

export interface RankTierPreview {
  id: 'maze' | 'mvp' | 'vip';
  name: string;
  badgeLabel: string;
  badgeTone: LuckPermsGroup['tone'];
  priceLabel: string;
  summary: string;
  perks: string[];
  featured?: boolean;
}

export interface MarketSampleItem {
  item: string;
  priceLabel: string;
}

export type SupportRequestType = 'Ban appeal' | 'Purchase help' | 'Player report';

export interface SupportRequestPayload {
  username: string;
  requestType: SupportRequestType;
  message: string;
  acceptedRules: boolean;
}

export interface SupportSubmissionResult {
  ticketId: string;
  source: DataSource;
  submittedAt: string;
  summary: string;
}

export interface NoticeItem {
  id: string;
  tone: 'gold' | 'emerald' | 'diamond' | 'redstone';
  tag: string;
  title: string;
  body: string;
  actionLabel?: string;
  actionTarget?: string;
}
