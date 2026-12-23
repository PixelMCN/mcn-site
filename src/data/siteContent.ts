import { NETWORK_CONFIG } from '../config/network';
import type { GameModeRealm, RankTierPreview, VoteSite } from '../types/minecraft';

/**
 * Editorial, player-facing content derived from project references.
 * Live metrics (player counts, TPS, scores, scheduled dates) come from the service layer.
 */
export interface RealmDirectoryMeta {
  playStyle: 'solo' | 'coop' | 'progression' | 'combat' | 'building';
  playStyleLabel: string;
  mainFocus: string;
  bestFor: string;
}

export const REALM_META: Record<GameModeRealm['id'], RealmDirectoryMeta> = {
  survival: {
    playStyle: 'solo',
    playStyleLabel: 'Claims & trading',
    mainFocus: 'Protected survival builds and player shops',
    bestFor: 'Players who want a long-term base',
  },
  dungeons: {
    playStyle: 'coop',
    playStyleLabel: 'Party runs',
    mainFocus: 'Timed labyrinth floors with vault loot',
    bestFor: 'Small groups looking for co-op runs',
  },
  skyblock: {
    playStyle: 'progression',
    playStyleLabel: 'Island grind',
    mainFocus: 'Resource farms, custom enchants, and expansion',
    bestFor: 'Players who enjoy steady progression',
  },
  pvp: {
    playStyle: 'combat',
    playStyleLabel: 'Arena duels',
    mainFocus: 'Walled maze fights with preset kits and ELO',
    bestFor: 'Short competitive matches',
  },
  creative: {
    playStyle: 'building',
    playStyleLabel: 'Freebuild',
    mainFocus: 'Dedicated plots and community build contests',
    bestFor: 'Planning bases or testing designs',
  },
};

export const REALMS_CATALOG: GameModeRealm[] = [
  {
    id: 'survival',
    name: 'Survival SMP',
    category: 'survival',
    summary: 'Claim land, set up player shops, and keep one base through the whole season.',
    description:
      'The main survival world on MazecraftMC. Land claims protect your builds and chests, shops run on player-set prices, and worlds stay up across long seasons.',
    tags: ['Land Claims', 'Economy', '1.21.4'],
    state: 'unavailable',
    onlinePlayers: null,
    maxPlayers: null,
    versionLabel: '1.20 to 1.21.4',
    note: 'Main survival world',
    highlights: [
      'Protected land claims for bases and storage',
      'Player-run shops with market-driven prices',
      'Seasons built for long-term builds',
    ],
    imageKey: 'survival',
    imageAlt: 'Lantern-lit Minecraft wheat fields in front of a spruce house and stone-walled courtyard at dusk',
  },
  {
    id: 'dungeons',
    name: 'Maze Dungeons',
    category: 'dungeons',
    summary: 'Group up with friends, clear shifting labyrinth floors, and reach the vault before time runs out.',
    description:
      'Timed dungeon runs meant to be played in a party. Each run drops you into walled maze floors with encounters along the way and custom loot at the vault.',
    tags: ['Parties', 'Custom Loot'],
    state: 'unavailable',
    onlinePlayers: null,
    maxPlayers: null,
    versionLabel: '1.20 to 1.21.4',
    note: 'Co-op dungeon mode',
    highlights: [
      'Party runs through walled labyrinth floors',
      'Timed vault finishes with custom loot',
      'New themed floors added across updates',
    ],
    imageKey: 'dungeons',
    imageAlt: 'Misty golden Minecraft swamp pond lined with trees, lily pads, and lotus blossoms',
  },
  {
    id: 'skyblock',
    name: 'Skyblock',
    category: 'skyblock',
    summary: 'Start on a single floating island and build it out with farms, trading, and custom enchantments.',
    description:
      'Classic skyblock progression with Season 4 updates and custom enchants. Expand your island carefully, trade extra materials, and track your rank as the island grows.',
    tags: ['Season 4', 'Custom Enchants'],
    state: 'unavailable',
    onlinePlayers: null,
    maxPlayers: null,
    versionLabel: '1.20 to 1.21.4',
    note: 'Island progression mode',
    highlights: [
      'Single-island start focused on farming and expansion',
      'Custom enchantments for tools and gear',
      'Seasonal island progress',
    ],
    imageKey: 'skyblock',
    imageAlt: 'Mirror-calm Minecraft horizon reflecting blocky forest islands and a lone oak tree',
  },
  {
    id: 'pvp',
    name: 'PvP Arena',
    category: 'pvp',
    summary: 'Fast duels inside walled maze maps using preset kits and ranked ELO.',
    description:
      'Built for quick fights instead of long survival grinds. Grab a balanced kit, learn the corners of each walled map, and climb the ranked ladder with anti-cheat checks running.',
    tags: ['Ranked ELO', 'Kits'],
    state: 'unavailable',
    onlinePlayers: null,
    maxPlayers: null,
    versionLabel: '1.20 to 1.21.4',
    note: 'Arena combat mode',
    highlights: [
      'Compact walled maze maps for quick matches',
      'Preset kits so fights stay even',
      'Ranked ELO format backed by anti-cheat',
    ],
    imageKey: 'pvp',
    imageAlt: 'Overhead Minecraft biome map showing winding rivers, forests, plains, and ocean islands',
  },
  {
    id: 'creative',
    name: 'Creative Plots',
    category: 'creative',
    summary: 'Claim a flat plot to draft survival bases, test ideas, or join build contests.',
    description:
      'No resource gathering required. Use your own plot to work out block palettes, redstone wiring, or full contest entries before building them in survival.',
    tags: ['Plots', 'Build Contests'],
    state: 'unavailable',
    onlinePlayers: null,
    maxPlayers: null,
    versionLabel: '1.20 to 1.21.4',
    note: 'Plot building mode',
    highlights: [
      'Dedicated plots for planning large builds',
      'Good place to test layouts before Survival SMP',
      'Build contests run for the community',
    ],
    imageKey: 'creative',
    imageAlt: 'Cozy Minecraft hillside village with spruce trees, lanterns, flowers, and market stalls',
  },
];

export const RANK_TIERS: RankTierPreview[] = [
  {
    id: 'maze',
    name: 'Maze+',
    badgeLabel: 'Top lifetime rank',
    badgeTone: 'maze',
    priceLabel: '$19.99',
    featured: true,
    summary: 'Includes all lifetime utilities, guild creation, hub flight, and a monthly cosmetic key.',
    perks: [
      'Gold chat prefix and hub flight',
      '15 /sethome slots and guild creation',
      '/enderchest, /craft, and /anvil commands',
      'Monthly cosmetic vault key',
    ],
  },
  {
    id: 'mvp',
    name: 'MVP',
    badgeLabel: 'Lifetime rank',
    badgeTone: 'mvp',
    priceLabel: '$12.99',
    summary: 'Extra homes, nickname styling, and priority queue when a new season opens.',
    perks: [
      'Diamond chat tag and nickname styling',
      '10 /sethome slots',
      'Portable /enderchest access',
      'Priority queue on season launches',
    ],
  },
  {
    id: 'vip',
    name: 'VIP',
    badgeLabel: 'Lifetime rank',
    badgeTone: 'vip',
    priceLabel: '$7.99',
    summary: 'Basic convenience commands and an emerald chat tag.',
    perks: [
      'Emerald chat tag',
      'White chat formatting',
      '5 extra /sethome slots',
      '/craft and /hat commands',
    ],
  },
];

export const RANK_COMPARISON_ROWS = [
  { label: 'Chat tag & prefix', vip: 'Emerald tag', mvp: 'Diamond tag', maze: 'Gold prefix' },
  { label: 'Extra /sethome slots', vip: '5 extra', mvp: '10 total', maze: '15 total' },
  { label: 'Portable /craft', vip: 'Included', mvp: 'Included', maze: 'Included' },
  { label: 'Portable /enderchest', vip: 'No', mvp: 'Included', maze: 'Included' },
  { label: 'Portable /anvil', vip: 'No', mvp: 'No', maze: 'Included' },
  { label: 'Hub flight', vip: 'No', mvp: 'No', maze: 'Included' },
  { label: 'Guild creation', vip: 'No', mvp: 'No', maze: 'Included' },
  { label: 'Monthly cosmetic key', vip: 'No', mvp: 'No', maze: 'Included' },
] as const;

export const VOTE_SITES: VoteSite[] = [
  {
    id: 'msl',
    index: '01',
    name: 'Minecraft-Server-List',
    rewardSummary: '1x Vote Key and 250 Maze Coins',
    url: null,
    defaultClaimed: false,
  },
  {
    id: 'pmc',
    index: '02',
    name: 'PlanetMinecraft',
    rewardSummary: '1x Vote Key and 250 Maze Coins',
    url: null,
    defaultClaimed: false,
  },
  {
    id: 'topg',
    index: '03',
    name: 'TopG Minecraft',
    rewardSummary: '1x Vote Key and 250 Maze Coins',
    url: null,
    defaultClaimed: false,
  },
];

export const SERVER_RULES = [
  {
    id: 'fair-play',
    category: 'Fair Play',
    title: 'No cheating or unfair clients',
    penalty: 'Ban',
    explanation:
      'Hacked clients, x-ray packs, macros, auto-clickers, and exploits are banned across all modes.',
  },
  {
    id: 'claims-griefing',
    category: 'Claims & Builds',
    title: 'No griefing or stealing inside claims',
    penalty: 'Temp ban',
    explanation:
      'Leave protected bases and storage chests alone. Breaking, flooding, trapping, or looting inside someone else’s claim leads to a temporary ban.',
  },
  {
    id: 'respectful-chat',
    category: 'Chat & Conduct',
    title: 'Keep chat respectful',
    penalty: 'Mute',
    explanation:
      'No harassment, slurs, spam, or constant flooding in public chat, party chat, or signs.',
  },
  {
    id: 'no-advertising',
    category: 'Chat & Conduct',
    title: 'No advertising other servers',
    penalty: 'Mute',
    explanation:
      'Do not share IPs, Discord invites, or ads for other Minecraft servers in chat or private messages.',
  },
] as const;

export const SUPPORT_FAQS = [
  {
    q: 'Is MazecraftMC free to play?',
    a: 'Yes. All five modes are free to join. Store ranks are optional cosmetics and quality-of-life commands.',
  },
  {
    q: 'Can Bedrock players join?',
    a: `Use ${NETWORK_CONFIG.serverHost} with port ${NETWORK_CONFIG.bedrockPort} on mobile or Windows. Some consoles do not allow custom server addresses.`,
  },
  {
    q: 'Which Java versions work?',
    a: `Versions ${NETWORK_CONFIG.referenceVersionRange} are supported on Java Edition.`,
  },
  {
    q: 'I bought something and did not get it yet.',
    a: 'Log out and rejoin first so queued commands can run. If it still has not shown up, send a Purchase help request with your exact username.',
  },
  {
    q: 'How do ban or mute appeals work?',
    a: 'Fill out the form on this page, pick Ban appeal, and write your exact username plus what happened before staff review it.',
  },
] as const;

export const NETWORK_HIGHLIGHTS = [
  {
    number: '01',
    title: 'Player shops',
    body: 'Prices on Survival SMP are set by players instead of a fixed server shop. Open a stall, stock it, and undercut your neighbors.',
  },
  {
    number: '02',
    title: 'Custom terrain',
    body: 'World generation is adjusted with custom terrain and added structures rather than untouched default seeds.',
  },
  {
    number: '03',
    title: 'Moderation and appeals',
    body: 'Anti-cheat checks and staff review handle cheating reports, and anyone can submit an appeal from the Support page.',
  },
] as const;
