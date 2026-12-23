/**
 * Centralized network configuration.
 * Replace unconfirmed reference defaults here when live server settings are finalized.
 */
export const NETWORK_CONFIG = {
  brandName: 'MazecraftMC Network',
  shortName: 'MazecraftMC',
  serverHost: 'play.mazecraftmc.fun',
  javaPort: 25565,
  bedrockPort: 19132,
  /** Version range listed in reference-components.html; confirm against live proxy. */
  referenceVersionRange: '1.20 to 1.21.4',
  /** Toggle to false if Bedrock cross-play is not active on the production proxy. */
  bedrockConfiguredInReference: true,
  /** Set VITE_API_BASE_URL (e.g. https://api.mazecraftmc.fun/v1) to switch from mock to live API. */
  apiBaseUrl: (import.meta.env.VITE_API_BASE_URL as string | undefined)?.trim() || null,
  /** External URLs remain null until verified by the server owner. No dead links are shipped. */
  discordInviteUrl: (import.meta.env.VITE_DISCORD_INVITE_URL as string | undefined)?.trim() || null,
  storeUrl: (import.meta.env.VITE_STORE_URL as string | undefined)?.trim() || null,
  /** Request timeout for live API fetches in milliseconds. */
  requestTimeoutMs: 8000,
} as const;

export const CONNECTION_ADDRESSES = {
  java: NETWORK_CONFIG.serverHost,
  bedrockHost: NETWORK_CONFIG.serverHost,
  bedrockPort: String(NETWORK_CONFIG.bedrockPort),
  bedrockCombined: `${NETWORK_CONFIG.serverHost}:${NETWORK_CONFIG.bedrockPort}`,
} as const;

export const INTEGRATION_TARGETS = [
  {
    id: 'paper-status',
    name: 'Paper / Spigot / Velocity Status API',
    purpose: 'Live realm online state, player counts, capacity, MOTD, and TPS.',
    endpoint: 'GET /status and GET /realms',
    configured: Boolean(NETWORK_CONFIG.apiBaseUrl),
  },
  {
    id: 'plan',
    name: 'Plan Player Analytics',
    purpose: 'Session history, playtime leaderboards, and retention charts.',
    endpoint: 'GET /leaderboards and GET /players/:username',
    configured: Boolean(NETWORK_CONFIG.apiBaseUrl),
  },
  {
    id: 'placeholderapi',
    name: 'PlaceholderAPI Bridge',
    purpose: 'Dynamic realm placeholders for economy balances, streaks, and votes.',
    endpoint: 'GET /placeholders?player=:username',
    configured: Boolean(NETWORK_CONFIG.apiBaseUrl),
  },
  {
    id: 'luckperms',
    name: 'LuckPerms Web / Group API',
    purpose: 'Verified player rank prefixes, staff roles, and permission weights.',
    endpoint: 'GET /players/:username/groups',
    configured: Boolean(NETWORK_CONFIG.apiBaseUrl),
  },
  {
    id: 'support',
    name: 'Support & Appeal Backend',
    purpose: 'Routes ban appeals, purchase help, and player reports to staff review.',
    endpoint: 'POST /support/requests',
    configured: Boolean(NETWORK_CONFIG.apiBaseUrl),
  },
] as const;
