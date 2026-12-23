import { useEffect, useRef, useState } from 'react';
import { BANNER_MEDIA, GALLERY_MEDIA } from '../assets/media';
import { Button, ButtonLink, ButtonRouterLink } from '../components/Button';
import { DiscordIcon } from '../components/Icons';
import { Modal } from '../components/Modal';
import { PageBanner } from '../components/PageBanner';
import { NETWORK_CONFIG } from '../config/network';
import { useAsyncResource } from '../hooks/useAsyncResource';
import { usePageMeta } from '../hooks/usePageMeta';
import { getNetworkProvider } from '../services';

export function CommunityPage() {
  usePageMeta(
    'Community',
    'Connect with MazecraftMC Network players, view announcements, events, patch notes, and gameplay screenshots.'
  );

  const provider = getNetworkProvider();
  const eventsRes = useAsyncResource(() => provider.getEvents(), [provider]);
  const changelogRes = useAsyncResource(() => provider.getChangelog(), [provider]);

  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [scrollIndex, setScrollIndex] = useState(1);
  const railRef = useRef<HTMLDivElement | null>(null);

  const activeItem = activeIndex !== null ? GALLERY_MEDIA[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        setActiveIndex((idx) => (idx === null ? null : (idx + 1) % GALLERY_MEDIA.length));
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex((idx) =>
          idx === null ? null : (idx - 1 + GALLERY_MEDIA.length) % GALLERY_MEDIA.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex]);

  const handleScroll = () => {
    const el = railRef.current;
    if (!el || el.children.length < 2) return;
    const first = el.children[0] as HTMLElement;
    const second = el.children[1] as HTMLElement;
    const step = second.offsetLeft - first.offsetLeft || 1;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    const idx =
      atEnd && el.scrollLeft > 0 ? GALLERY_MEDIA.length - 1 : Math.round(el.scrollLeft / step);
    setScrollIndex(Math.min(GALLERY_MEDIA.length, Math.max(1, idx + 1)));
  };

  return (
    <>
      <PageBanner
        eyebrow="Players"
        title="Community"
        lead="Discord, announcements, build screenshots, and patch notes."
        image={BANNER_MEDIA.community}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Community' }]}
        action={
          NETWORK_CONFIG.discordInviteUrl ? (
            <ButtonLink
              variant="blurple"
              href={NETWORK_CONFIG.discordInviteUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <DiscordIcon />
              <span>Join Discord</span>
            </ButtonLink>
          ) : (
            <Button variant="blurple" disabled>
              <DiscordIcon />
              <span>Discord invite soon</span>
            </Button>
          )
        }
      />

      {/* World Screenshots as the visual heart of Community */}
      <section className="page-section surface-deepslate" aria-labelledby="gallery-heading">
        <div className="container">
          <div className="section-head">
            <div className="section-head__copy">
              <span className="mc-eyebrow">Gallery</span>
              <h2 id="gallery-heading" className="section-head__title">
                Screenshots
              </h2>
              <p className="section-head__desc">
                Click any shot to open it larger. Arrow keys move between images.
              </p>
            </div>
            <div className="section-head__action">
              <ButtonRouterLink variant="emerald" size="sm" to="/vote">
                Daily Vote
              </ButtonRouterLink>
              <ButtonRouterLink variant="gold" size="sm" to="/store">
                Ranks &amp; Store
              </ButtonRouterLink>
            </div>
          </div>

          <div ref={railRef} className="gallery-feature-grid" onScroll={handleScroll}>
            {GALLERY_MEDIA.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className="gallery-shot"
                aria-label={`Open screenshot: ${item.title}`}
                onClick={() => setActiveIndex(idx)}
              >
                <img
                  src={item.src}
                  width={item.width}
                  height={item.height}
                  alt={item.alt}
                  loading={idx < 3 ? 'eager' : 'lazy'}
                  decoding="async"
                />
                <span className="gallery-shot__caption">{item.title}</span>
              </button>
            ))}
          </div>
          <div className="gallery-counter" aria-live="polite">
            {scrollIndex} / {GALLERY_MEDIA.length}
          </div>
        </div>
      </section>

      {/* Events & Changelog */}
      <section className="page-section" aria-labelledby="updates-heading">
        <div className="container">
          <h2 id="updates-heading" className="sr-only">
            Events and Changelog
          </h2>
          <div className="community-split">
            <div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: 14 }}>Upcoming events</h3>
              {eventsRes.status === 'loading' ? (
                <div className="mc-panel mc-state-box" role="status">
                  Loading events...
                </div>
              ) : eventsRes.data && eventsRes.data.length > 0 ? (
                <div className="changelog-stack">
                  {eventsRes.data.map((ev) => (
                    <article key={ev.id} className="mc-panel mc-panel--raised" style={{ padding: 20 }}>
                      <span className="mc-tag">{ev.eyebrow}</span>
                      <h4 style={{ marginTop: 10 }}>{ev.title}</h4>
                      <p className="mc-muted" style={{ marginTop: 4 }}>
                        {ev.scheduleLabel}
                      </p>
                      <p style={{ marginTop: 10, fontSize: 14 }}>{ev.summary}</p>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="mc-panel mc-state-box">
                  <h4>Nothing scheduled right now</h4>
                  <p className="mc-muted">
                    Events are posted here and on Discord when dates are set.
                  </p>
                </div>
              )}
            </div>

            <div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: 14 }}>Changelog</h3>
              {changelogRes.status === 'loading' ? (
                <div className="mc-panel mc-state-box" role="status">
                  Loading patch notes...
                </div>
              ) : changelogRes.data && changelogRes.data.length > 0 ? (
                <div className="changelog-stack">
                  {changelogRes.data.map((entry, idx) => (
                    <details key={entry.id} className="mc-panel changelog-entry" open={idx === 0}>
                      <summary>
                        <time className="changelog-date" dateTime={entry.isoDate}>
                          <b>{entry.day}</b>
                          <span>{entry.month}</span>
                        </time>
                        <div>
                          <h4>{entry.title}</h4>
                          <span className="changelog-entry__count">
                            {entry.items.length} changes
                          </span>
                        </div>
                        <span className="mc-tag">{entry.isoDate}</span>
                      </summary>
                      <ul className="changelog-list">
                        {entry.items.map((item) => (
                          <li key={item.text}>
                            <span className={`mc-rank mc-rank--${item.tone}`}>{item.type}</span>
                            <span>{item.text}</span>
                          </li>
                        ))}
                      </ul>
                    </details>
                  ))}
                </div>
              ) : (
                <div className="mc-panel mc-state-box">
                  <h4>No patch notes yet</h4>
                  <p className="mc-muted">
                    Changes and fixes will be posted here as updates go out.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Modal
        open={Boolean(activeItem)}
        title={activeItem?.title ?? 'Screenshot'}
        wide
        onClose={() => setActiveIndex(null)}
        footer={
          activeIndex !== null ? (
            <>
              <Button
                variant="iron"
                size="sm"
                onClick={() =>
                  setActiveIndex((activeIndex - 1 + GALLERY_MEDIA.length) % GALLERY_MEDIA.length)
                }
              >
                Previous
              </Button>
              <Button
                variant="iron"
                size="sm"
                onClick={() => setActiveIndex((activeIndex + 1) % GALLERY_MEDIA.length)}
              >
                Next
              </Button>
              <Button variant="gold" size="sm" onClick={() => setActiveIndex(null)}>
                Close
              </Button>
            </>
          ) : null
        }
      >
        {activeItem ? (
          <>
            <div className="lightbox-frame">
              <img
                src={activeItem.src}
                width={activeItem.width}
                height={activeItem.height}
                alt={activeItem.alt}
              />
            </div>
            <p>{activeItem.caption}</p>
            <p className="mc-muted">{activeItem.sourceLabel}</p>
          </>
        ) : null}
      </Modal>
    </>
  );
}
