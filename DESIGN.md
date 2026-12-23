# MazecraftMC Network — Design System & Website Implementation Guide

This document defines the visual system and website direction for MazecraftMC Network. It is based on the implemented patterns in `reference-components.html`. When a component is shown in that file, treat its structure, proportions, states, and styling as the primary reference.

The reference HTML is a **component library**, not the finished landing page. Compose its patterns into a coherent, content-led website; do not reproduce the library navigation or specimen layout.

## 1. Brand and design direction

**Visual concept: Gilded Deepslate.**

The identity combines warm, crafted gold with cool iron and deep slate surfaces. The site should feel like a well-made Minecraft network interface: tactile, structured, readable, and grounded in the game without looking like a retro game launcher.

- Use dark obsidian/slate surfaces as the foundation.
- Use gold for primary actions, key emphasis, and selected states.
- Use iron tones for secondary actions, borders, and supporting interface elements.
- Use emerald, diamond-blue, and redstone only for meaningful semantic states.
- Prefer real Minecraft screenshots and restrained interface details over decorative motifs.
- Create variety through layout and imagery, not through excessive effects or ornaments.

## 2. Design tokens

Use these values as the canonical palette. They supersede older color values in earlier drafts of this guide.

### Colors

| Token | HEX | Intended use |
|---|---|---|
| Gold 200 | `#FCF078` | Bright gold highlight, focus and high-emphasis state |
| Gold 400 | `#F0CC3C` | Primary gold highlight and hover |
| Gold 500 | `#E49C0C` | Main gold action and brand accent |
| Gold 900 | `#661E0C` | Deep gold/brown pressed edge or shadow |
| Obsidian 950 | `#0B0E16` | Main page background |
| Slate 900 | `#111622` | Deep navigation and large surface |
| Slate 850 | `#151B28` | Raised surface |
| Slate 800 | `#1A2130` | Panels, cards, inputs |
| Slate 700 | `#252E3F` | Hover surfaces and stronger borders |
| Slate 600 | `#344158` | Structural border and divider |
| Slate 500 | `#465672` | Secondary border and muted structural detail |
| Iron 100 | `#F4F6F8` | Primary text |
| Iron 300 | `#C4CED8` | Secondary text and icon tone |
| Iron 500 | `#8594A6` | Muted text and metadata |
| Emerald 300 | `#6EE7A0` | Positive state text |
| Emerald 500 | `#34D375` | Online and success |
| Emerald 600 | `#1FA858` | Success interaction and deeper green |
| Emerald 800 | `#115E32` | Success pressed/deep state |
| Diamond 300 | `#7DD3FC` | Informational highlight |
| Diamond 400 | `#38BDF8` | Information accent |
| Diamond 600 | `#0284C7` | Strong information state |
| Diamond 800 | `#0C4A6E` | Deep information state |
| Redstone 300 | `#FCA5A5` | Error text |
| Redstone 500 | `#E5484D` | Offline/error |
| Redstone 600 | `#C52D33` | Strong error state |
| Redstone 800 | `#7A1419` | Deep error state |

Discord uses its familiar blurple (`#5865F2`) only on Discord-specific actions.

### CSS variables

```css
:root {
  --gold-200: #FCF078;
  --gold-400: #F0CC3C;
  --gold-500: #E49C0C;
  --gold-900: #661E0C;

  --obsidian-950: #0B0E16;
  --slate-900: #111622;
  --slate-850: #151B28;
  --slate-800: #1A2130;
  --slate-700: #252E3F;
  --slate-600: #344158;
  --slate-500: #465672;

  --iron-100: #F4F6F8;
  --iron-300: #C4CED8;
  --iron-500: #8594A6;

  --emerald-300: #6EE7A0;
  --emerald-500: #34D375;
  --emerald-600: #1FA858;
  --emerald-800: #115E32;

  --diamond-300: #7DD3FC;
  --diamond-400: #38BDF8;
  --diamond-600: #0284C7;
  --diamond-800: #0C4A6E;

  --redstone-300: #FCA5A5;
  --redstone-500: #E5484D;
  --redstone-600: #C52D33;
  --redstone-800: #7A1419;

  --font-display: "Chakra Petch", sans-serif;
  --font-body: "Plus Jakarta Sans", sans-serif;
  --font-mono: "JetBrains Mono", monospace;

  --radius-xs: 2px;
  --radius-sm: 4px;
  --container-max: 1080px;
  --focus-ring: 2px solid var(--gold-200);
}
```

## 3. Typography

Use the font pairing already present in the reference:

- **Display and headings:** Chakra Petch, weights 600–700.
- **Body and interface copy:** Plus Jakarta Sans, weights 400–700.
- **Technical values:** JetBrains Mono, weights 400–600.

Use Chakra Petch for prominent headings and selected short labels, not for long paragraphs. Use JetBrains Mono for server addresses, ports, versions, player counts, scores, and compact technical metadata.

Keep body copy readable and sentence case. Uppercase micro-labels may be used sparingly for short category labels.

## 4. Layout, spacing and surfaces

- Main content max-width: **1080px**, centered.
- Use consistent horizontal gutters; approximately 24px desktop and 16px mobile.
- Give major sections generous vertical separation, but let content density determine exact spacing.
- Use asymmetric compositions, split layouts, horizontal banners, tables, and bento layouts where they serve the content.
- Do not force every section into the same card grid.
- Use solid slate surfaces rather than translucent glass panels.
- Borders should be crisp and quiet, generally using Slate 600 or Slate 500.
- Corner radii are intentionally restrained: 2px or 4px. Do not introduce large rounded cards or pill-shaped containers.
- Use depth sparingly. The interface should read through contrast and structure, not glow effects.

## 5. Buttons and interaction states

Follow the button patterns in `reference-components.html`.

### Gold primary action
- Gold 500 background, dark readable text.
- Gold 900 lower edge to create a restrained tactile/pressed-button effect.
- Hover may brighten toward Gold 400.
- Pressed state should visibly compress the lower edge and move the button down slightly.
- Use for the main action in a section, such as Play Now, Copy IP, or an important store action.

### Iron secondary action
- Slate 800 background with Iron 100 text.
- Slate border and restrained lower edge.
- Use for secondary navigation and less prominent actions.

### Semantic actions
- Emerald for success or vote/reward actions.
- Blurple only for Discord.
- Redstone for destructive or error actions.

Buttons need clear focus-visible states, keyboard access, disabled states, and appropriate labels. Avoid excessive transitions; short transitions around 150–250ms are sufficient.

## 6. Server connection and status UI

Use the server modules shown in the reference rather than inventing a new visual language.

- Display the server address in JetBrains Mono.
- The reference address is `play.mazecraftmc.fun`. Keep it configurable in one place rather than scattering hardcoded values.
- Provide a clear Copy IP action. After copying, show a concise “Copied” confirmation for approximately two seconds.
- Support Java and Bedrock connection details where the actual server configuration confirms them.
- Show player counts and capacity only when backed by a real source. Placeholder values must be identified as demo data.
- Use text labels such as Online, Maintenance, Offline, and Status unavailable. A small semantic dot may accompany a label, but do not rely on a glowing or pulsing LED as the only status indicator.
- Include loading, empty, and error states for live data.
- Do not present example values in the component reference (such as player counts, TPS, ports, or version ranges) as verified live server facts.

## 7. Component patterns

`reference-components.html` is the visual and interaction reference for these patterns:

### Navigation
A compact horizontal navbar with the logo, links for Game Modes, Features, Community, Store, and Rules, plus online status and a Copy IP action. On mobile, collapse links into an accessible drawer and keep the connection action easy to reach.

### Hero
Use a wide, image-led hero with a real Minecraft screenshot. Apply a dark overlay only as needed for text contrast. The hero should contain:
- A clear headline and short network description.
- A prominent server IP copy control.
- A concise server status/player summary.
- A secondary community action, such as Join Discord, only when a valid invite exists.

Do not hardcode sample online counts as real data.

### Game modes
Use the reference's image-led mode cards: prominent 16:9 gameplay image, title, short description, player/status information when available, and a small number of relevant tags. The reference includes Survival SMP, Maze Dungeons, Skyblock, PvP Arena, and Creative Plots as examples. Confirm which modes are actually offered before presenting them as live offerings.

### Features
Use the reference's bento-style feature composition. Feature content may include economy, custom world generation, and fair play where these claims are accurate. Mix larger feature panels with smaller supporting items; do not repeat identical icon cards.

### Join instructions
Use the Java Edition / Bedrock Edition tab pattern from the reference. Present concise, numbered steps with accurate connection details. Do not promise Bedrock support unless it is confirmed.

### Events and announcements
Use the event countdown and notice patterns only when there is a real scheduled event or announcement. Dates, countdowns, and rewards must come from maintained data, not static invented claims.

### Community hub
Use a horizontal group of distinct destinations for Discord, Store, and Voting. Each item should have its own clear purpose and action. Only show working, verified links and real member/vote counts.

### Leaderboards and changelog
Use a readable table/list for leaderboard rows and compact dated entries for changelog items. Do not fabricate player names, scores, update dates, or patch notes on the production site.

### Server status
Use the realm status pattern with explicit text states, player count/capacity where available, and a short description. Provide loading, empty, and error states. Never imply that static mock values are live.

### Help, rules and support
Use a compact FAQ accordion, readable rules list, and accessible support form. Clearly label required fields and validation errors. Do not collect sensitive information that is not necessary to handle a request.

### Store and ranks
The reference includes rank tiers, prices, and item-lore patterns. Treat all names, prices, perks, and purchase links as sample content until confirmed by the server owner. Avoid pay-to-win claims unless the actual store/perk model supports them.

### Dialogs, pagination and footer
Use the reference's confirmation dialog, breadcrumbs/pagination, pre-footer CTA, and grouped footer links where relevant. Dialogs must support keyboard focus and Escape dismissal.

## 8. Imagery

- Use genuine Minecraft in-game screenshots, preferably from the actual network's worlds and builds.
- Prioritize high-resolution, well-composed screenshots with a consistent visual treatment.
- Choose images that match the mode or feature being described.
- Use appropriate aspect ratios and crop intentionally; do not stretch images.
- Use responsive image sizing, lazy loading below the fold, and eager loading only for the primary hero image.
- Avoid AI-generated Minecraft scenes, generic stock gaming images, unrelated screenshots, and decorative placeholder art.
- If actual MazecraftMC screenshots are not available, use clearly temporary, properly licensed Minecraft imagery and make replacement straightforward.

## 9. Motion and accessibility

- Keep motion purposeful and restrained.
- Prefer short transitions (150–250ms) for hover, pressed, and state changes.
- Avoid constant pulsing, floating decorations, parallax, and unnecessary scroll-triggered effects.
- Respect `prefers-reduced-motion`.
- Maintain sufficient text contrast.
- Provide visible keyboard focus, semantic landmarks, descriptive image alt text, and accessible names for icon-only controls.
- Tabs, accordions, dialogs, menus, and forms must work with keyboard and assistive technology.

## 10. Anti-patterns

Do not use:
- Neon purple/cyan gradients, glowing orb backgrounds, or neon outlines.
- Heavy glassmorphism or blur on ordinary content panels.
- Large rounded corners or pill-shaped cards.
- Pixel fonts for body text or navigation.
- Repetitive SaaS-style three-column feature cards.
- A glowing square or pulsing LED as the sole server status treatment.
- Decorative accent rails/bars that do not communicate state or hierarchy.
- Excessive badges, icon containers, uppercase text, monospace text, borders, shadows, or gradients.
- Unnecessary hover lifts, bounces, animated counters, and scroll effects.
- Fake live data, invented server features, fabricated community metrics, or unverified links.

## 11. Implementation guidance

Build the site with reusable components that follow this guide and the reference HTML. Keep design tokens centralized. Separate presentation from server data so live integrations can be added later without rebuilding the UI.

For future Minecraft integrations, define typed interfaces/services for:
- Server availability and status.
- Online player counts and capacity.
- Java/Bedrock connection information.
- Player profiles and statistics.
- Leaderboards.
- Events, votes, and announcements.

Use server-side endpoints or server-only modules for private credentials. Start with clearly marked mock data if no API is connected. Do not label mock data as live.

## 12. Source of truth and conflict resolution

1. `reference-components.html` is the source of truth for the actual component appearance, interaction patterns, and token values implemented in the reference kit.
2. This `DESIGN.md` explains how to compose those patterns into the full website.
3. If an older description conflicts with the implemented reference, follow the reference HTML and update this guide accordingly.
4. Do not copy the component library's specimen labels, demo data, or placeholder claims into the production website without verification.
