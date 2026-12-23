# MazecraftMC Network Website

Multi-page React + Vite + TypeScript website built with React Router using the Gilded Deepslate visual system defined in `DESIGN.md`.

## Routes

- `/` — Focused homepage introducing the network, connection instructions, game mode previews, highlights, Discord invitation, and join CTA.
- `/gamemodes` — Filterable directory of all realms with editorial gameplay sections.
- `/gamemodes/:slug` — Individual realm pages (`survival`, `dungeons`, `skyblock`, `pvp`, `creative`).
- `/leaderboards` — Filterable, sortable, paginated rankings table with neutral unavailable states when live feeds are offline.
- `/store` — Rank tiers, perk comparison matrix, chat prefix preview, and Vault Key lore panel.
- `/vote` — Voting destinations, rewards, instructions, and daily checklist.
- `/community` — Discord hub, upcoming events, changelog, and screenshot gallery with lightbox.
- `/rules` — Structured rules with sticky section index and enforcement outcomes.
- `/support` — Frequently asked questions and validated support/appeal request form.
- `*` — On-brand 404 page.

## Development & Build

```bash
npm install
npm run dev
npm run typecheck
npm run build
npm run preview
```

`public/_redirects` configures SPA history fallback for Netlify/Cloudflare Pages. For Nginx, Apache, or Vercel, route unknown paths to `/index.html` so direct URL navigation and page refreshes resolve cleanly.

## Minecraft Integration Layer

Presentation components are decoupled from Minecraft server software and plugins via `src/services/networkProvider.ts`:

- `src/config/network.ts`: Centralized host (`play.mazecraftmc.fun`), Bedrock port (`19132`), optional env-configured URLs.
- `src/types/minecraft.ts`: Domain models for Paper/Spigot/Velocity status, Plan player analytics, PlaceholderAPI placeholders, LuckPerms groups, leaderboards, events, changelog, votes, and support tickets.
- `src/services/mockProvider.ts`: Safe fallback used when `VITE_API_BASE_URL` is unset. Returns neutral empty/unavailable responses for live metrics so fabricated values are never shown to visitors.
- `src/services/apiProvider.ts`: REST client targeting `VITE_API_BASE_URL`.

Copy `.env.example` to `.env.local` to configure `VITE_API_BASE_URL`, `VITE_DISCORD_INVITE_URL`, and `VITE_STORE_URL`. Keep secret plugin keys server-side.

## Asset Credits

- Mazecraft logo: supplied in `reference-components.html`.
- Background and gameplay screenshots: optimized WebP copies generated from the supplied originals in `src/assets/backgrounds/`.
