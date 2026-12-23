import { useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { BANNER_MEDIA, HERO_MEDIA, REALM_MEDIA } from '../assets/media';
import { Button, ButtonLink, ButtonRouterLink } from '../components/Button';
import { CopyAddressBar } from '../components/CopyAddressBar';
import { SectionHeader } from '../components/SectionHeader';
import { Tabs, type TabOption } from '../components/Tabs';
import { CONNECTION_ADDRESSES, NETWORK_CONFIG } from '../config/network';
import { NETWORK_HIGHLIGHTS, REALMS_CATALOG } from '../data/siteContent';
import { usePageMeta } from '../hooks/usePageMeta';
import type { LayoutContext } from '../layout/SiteLayout';

type EditionId = 'java' | 'bedrock';

const EDITION_TABS: ReadonlyArray<TabOption<EditionId>> = [
  { id: 'java', label: 'Java Edition' },
  { id: 'bedrock', label: 'Bedrock Edition' },
];

export function HomePage() {
  usePageMeta(
    `${NETWORK_CONFIG.brandName} | Minecraft Java & Bedrock Server`,
    `Join MazecraftMC at ${NETWORK_CONFIG.serverHost} for Survival SMP, Maze Dungeons, Skyblock, PvP Arena, and Creative Plots.`
  );

  const { copiedValue, onCopyAddress } = useOutletContext<LayoutContext>();
  const [edition, setEdition] = useState<EditionId>('java');
  const ipCopied = copiedValue === NETWORK_CONFIG.serverHost;

  return (
    <>
      {/* 1. Full-Viewport (100svh) Minecraft Hero */}
      <section className="world-hero" aria-labelledby="hero-title">
        <img
          className="world-hero__img"
          src={HERO_MEDIA.src}
          width={HERO_MEDIA.width}
          height={HERO_MEDIA.height}
          alt={HERO_MEDIA.alt}
          fetchPriority="high"
          decoding="async"
        />
        <div className="world-hero__scrim" aria-hidden="true" />

        <div className="container world-hero__content">
          <div className="world-hero__main">
            <h1 id="hero-title" className="world-hero__title">
              Survival, dungeons, and PvP on one server.
            </h1>
            <p className="world-hero__lead">
              Land claims, player shops, timed party dungeons, skyblock islands, walled PvP arenas,
              and creative plots. Free to join on Java and Bedrock.
            </p>
            <div className="world-hero__actions">
              <CopyAddressBar
                address={CONNECTION_ADDRESSES.java}
                copied={ipCopied}
                onCopy={onCopyAddress}
              />
            </div>
          </div>

          <dl className="world-hero__strip">
            <div className="hero__meta">
              <dt>Server address</dt>
              <dd>{NETWORK_CONFIG.serverHost}</dd>
            </div>
            <div className="hero__meta">
              <dt>Java versions</dt>
              <dd>{NETWORK_CONFIG.referenceVersionRange}</dd>
            </div>
            <div className="hero__meta">
              <dt>Bedrock port</dt>
              <dd>{NETWORK_CONFIG.bedrockPort}</dd>
            </div>
            <div className="hero__meta">
              <dt>Access</dt>
              <dd>Free to join</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* 2. Straightforward Intro + Quick Connect */}
      <section className="page-section surface-deepslate" aria-labelledby="intro-heading">
        <div className="container intro-world-grid">
          <div className="intro-world__copy">
            <span className="mc-eyebrow">Joining the server</span>
            <h2 id="intro-heading">Add the address once, pick any mode inside</h2>
            <p>
              Everything runs off the same lobby, so switching from a Survival base to a dungeon
              run or an arena match takes a second. Java supports {NETWORK_CONFIG.referenceVersionRange},
              and Bedrock uses port {NETWORK_CONFIG.bedrockPort} on mobile and Windows.
            </p>
            <div className="home-intro__links">
              <Link className="text-link" to="/gamemodes">
                Compare modes side by side
              </Link>
              <Link className="text-link" to="/rules">
                Read the server rules
              </Link>
            </div>
          </div>

          <div className="quick-join-block">
            <div className="connect-card__head">
              <h3>Quick connect</h3>
              <Tabs
                ariaLabel="Minecraft edition"
                options={EDITION_TABS}
                activeId={edition}
                onChange={setEdition}
                idPrefix="home-join"
              />
            </div>

            {edition === 'java' ? (
              <div id="home-join-panel-java" role="tabpanel" aria-labelledby="home-join-tab-java">
                <ol className="connect-steps">
                  <li>Open Java Edition ({NETWORK_CONFIG.referenceVersionRange}).</li>
                  <li>
                    Go to <strong>Multiplayer</strong> and click <strong>Add Server</strong>.
                  </li>
                  <li>
                    Paste <code>{CONNECTION_ADDRESSES.java}</code> and save.
                  </li>
                </ol>
                <Button
                  variant="gold"
                  size="sm"
                  block
                  onClick={() => onCopyAddress(CONNECTION_ADDRESSES.java)}
                >
                  Copy {CONNECTION_ADDRESSES.java}
                </Button>
              </div>
            ) : (
              <div
                id="home-join-panel-bedrock"
                role="tabpanel"
                aria-labelledby="home-join-tab-bedrock"
              >
                <ol className="connect-steps">
                  <li>
                    Click <strong>Play</strong>, then open the <strong>Servers</strong> tab.
                  </li>
                  <li>
                    Enter <code>{CONNECTION_ADDRESSES.bedrockHost}</code> and port{' '}
                    <code>{CONNECTION_ADDRESSES.bedrockPort}</code>.
                  </li>
                  <li>Save and join. Some consoles block custom server addresses.</li>
                </ol>
                <div className="connect-btn-pair">
                  <Button
                    variant="gold"
                    size="sm"
                    onClick={() => onCopyAddress(CONNECTION_ADDRESSES.bedrockHost)}
                  >
                    Copy host
                  </Button>
                  <Button
                    variant="iron"
                    size="sm"
                    onClick={() => onCopyAddress(CONNECTION_ADDRESSES.bedrockPort)}
                  >
                    Copy port {CONNECTION_ADDRESSES.bedrockPort}
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. Detailed Alternating Game Modes Showcase (moved from /gamemodes) */}
      <section id="modes" className="page-section" aria-labelledby="modes-showcase-heading">
        <div className="container">
          <SectionHeader
            id="modes-showcase-heading"
            eyebrow="Game modes"
            title="What you can play"
            description="All five modes are open from the lobby. Open any page below for the full breakdown."
            action={
              <ButtonRouterLink variant="iron" size="sm" to="/gamemodes">
                Compare modes
              </ButtonRouterLink>
            }
          />

          <div className="chapter-stack">
            {REALMS_CATALOG.map((realm, index) => {
              const isFlagship = index === 0;
              const isFlipped = !isFlagship && index % 2 === 0;

              if (isFlagship) {
                return (
                  <article key={realm.id} className="realm-chapter realm-chapter--full">
                    <img
                      className="realm-chapter__bg"
                      src={REALM_MEDIA[realm.imageKey].src}
                      width={REALM_MEDIA[realm.imageKey].width}
                      height={REALM_MEDIA[realm.imageKey].height}
                      alt={realm.imageAlt}
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="realm-chapter__scrim" aria-hidden="true" />
                    <div className="realm-chapter__body">
                      <div>
                        <h3>{realm.name}</h3>
                        <p style={{ marginTop: 12, color: 'var(--iron-100)' }}>
                          {realm.description}
                        </p>
                        <ul className="perk-list" style={{ marginTop: 16 }}>
                          {realm.highlights.map((point) => (
                            <li key={point}>
                              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                                <polyline points="20 6 9 17 4 12" />
                              </svg>
                              <span style={{ color: 'var(--iron-100)' }}>{point}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="mc-tags" style={{ marginTop: 16 }}>
                          {realm.tags.map((tag) => (
                            <span key={tag} className="mc-tag">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="editorial-mode__actions">
                        <ButtonRouterLink variant="gold" size="sm" to={`/gamemodes/${realm.id}`}>
                          Open {realm.name}
                        </ButtonRouterLink>
                        <ButtonRouterLink variant="iron" size="sm" to="/leaderboards">
                          Leaderboards
                        </ButtonRouterLink>
                      </div>
                    </div>
                  </article>
                );
              }

              return (
                <article
                  key={realm.id}
                  className={`realm-chapter${isFlipped ? ' realm-chapter--flip' : ''}`}
                >
                  <div className="realm-chapter__media">
                    <img
                      src={REALM_MEDIA[realm.imageKey].src}
                      width={REALM_MEDIA[realm.imageKey].width}
                      height={REALM_MEDIA[realm.imageKey].height}
                      alt={realm.imageAlt}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="realm-chapter__body">
                    <div>
                      <h3>{realm.name}</h3>
                      <p style={{ marginTop: 12 }}>{realm.description}</p>
                      <ul className="perk-list" style={{ marginTop: 14 }}>
                        {realm.highlights.map((point) => (
                          <li key={point}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                              <polyline points="20 6 9 17 4 12" />
                            </svg>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="mc-tags" style={{ marginTop: 16 }}>
                        {realm.tags.map((tag) => (
                          <span key={tag} className="mc-tag">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="editorial-mode__actions">
                      <ButtonRouterLink variant="gold" size="sm" to={`/gamemodes/${realm.id}`}>
                        Open {realm.name}
                      </ButtonRouterLink>
                      <ButtonRouterLink variant="ghost" size="sm" to="/leaderboards">
                        Rankings
                      </ButtonRouterLink>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Plain-spoken Server Highlights */}
      <section className="page-section surface-deepslate" aria-labelledby="highlights-heading">
        <div className="container">
          <SectionHeader
            id="highlights-heading"
            eyebrow="Server basics"
            title="How the server is run"
          />

          <div className="highlights-row">
            {NETWORK_HIGHLIGHTS.map((item) => (
              <article key={item.number} className="highlight-item">
                <span className="highlight-item__num" aria-hidden="true">
                  {item.number}
                </span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Community / Discord Band */}
      <section className="world-band" aria-labelledby="home-community-heading">
        <img
          className="world-band__img"
          src={BANNER_MEDIA.vote.src}
          width={BANNER_MEDIA.vote.width}
          height={BANNER_MEDIA.vote.height}
          alt={BANNER_MEDIA.vote.alt}
          loading="lazy"
          decoding="async"
        />
        <div className="world-band__scrim" aria-hidden="true" />
        <div className="container world-band__content">
          <div className="world-band__copy">
            <span className="mc-eyebrow">Community</span>
            <h2 id="home-community-heading">Find people to play with</h2>
            <p>
              Players group up for dungeon runs, trade items, and check server updates on Discord
              and in the community page.
            </p>
          </div>
          <div className="world-band__actions">
            {NETWORK_CONFIG.discordInviteUrl ? (
              <ButtonLink
                variant="blurple"
                href={NETWORK_CONFIG.discordInviteUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Join Discord
              </ButtonLink>
            ) : null}
            <ButtonRouterLink
              variant={NETWORK_CONFIG.discordInviteUrl ? 'iron' : 'blurple'}
              to="/community"
            >
              Community page
            </ButtonRouterLink>
          </div>
        </div>
      </section>
    </>
  );
}
