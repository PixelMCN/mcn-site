import { Link, useOutletContext, useParams } from 'react-router-dom';
import { REALM_MEDIA } from '../assets/media';
import { Button, ButtonRouterLink } from '../components/Button';
import { CopyAddressBar } from '../components/CopyAddressBar';
import { CONNECTION_ADDRESSES, NETWORK_CONFIG } from '../config/network';
import { REALMS_CATALOG } from '../data/siteContent';
import { usePageMeta } from '../hooks/usePageMeta';
import type { LayoutContext } from '../layout/SiteLayout';

export function GameModeDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { copiedValue, onCopyAddress } = useOutletContext<LayoutContext>();

  const realm = REALMS_CATALOG.find((item) => item.id === slug);

  usePageMeta(
    realm ? realm.name : 'Game Mode Not Found',
    realm ? realm.description : 'The requested game mode could not be found on MazecraftMC Network.'
  );

  if (!realm) {
    return (
      <section className="page-section">
        <div className="container">
          <div className="mc-panel mc-state-box">
            <h1>Game mode not found</h1>
            <p className="mc-muted">That realm URL does not exist. Browse the full list below.</p>
            <ButtonRouterLink variant="gold" to="/gamemodes">
              Back to Game Modes
            </ButtonRouterLink>
          </div>
        </div>
      </section>
    );
  }

  const others = REALMS_CATALOG.filter((item) => item.id !== realm.id).slice(0, 3);
  const ipCopied = copiedValue === NETWORK_CONFIG.serverHost;

  return (
    <>
      <section className="page-masthead">
        <div className="container">
          <nav aria-label="Breadcrumb">
            <ol className="mc-crumbs">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/gamemodes">Game Modes</Link>
              </li>
              <li aria-current="page">{realm.name}</li>
            </ol>
          </nav>

          <div className="page-masthead__row">
            <h1>{realm.name}</h1>
            <div className="mc-tags">
              {realm.tags.map((tag) => (
                <span key={tag} className="mc-tag">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="page-section surface-deepslate">
        <div className="container">
          <div className="detail-banner">
            <img
              src={REALM_MEDIA[realm.imageKey].src}
              width={REALM_MEDIA[realm.imageKey].width}
              height={REALM_MEDIA[realm.imageKey].height}
              alt={realm.imageAlt}
              fetchPriority="high"
            />
          </div>

          <div className="detail-grid">
            <div className="detail-main">
              <h2>About {realm.name}</h2>
              <p>{realm.description}</p>

              <h3>What you get</h3>
              <ul className="detail-checklist">
                {realm.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <aside className="mc-panel mc-panel--raised detail-aside" aria-label="How to connect">
              <h3>Join {realm.name}</h3>
              <p className="mc-muted">
                Connect to the lobby using the address below and pick {realm.name}.
              </p>
              <CopyAddressBar
                address={CONNECTION_ADDRESSES.java}
                compact
                copied={ipCopied}
                onCopy={onCopyAddress}
              />
              <div>
                <div className="mc-kv">
                  <span>Versions</span>
                  <b>{realm.versionLabel ?? NETWORK_CONFIG.referenceVersionRange}</b>
                </div>
                <div className="mc-kv">
                  <span>Bedrock port</span>
                  <b>{NETWORK_CONFIG.bedrockPort}</b>
                </div>
                <div className="mc-kv">
                  <span>Access</span>
                  <b>Free to play</b>
                </div>
              </div>
              <Button variant="iron" size="sm" block onClick={() => onCopyAddress(CONNECTION_ADDRESSES.bedrockCombined)}>
                Copy Bedrock :{NETWORK_CONFIG.bedrockPort}
              </Button>
            </aside>
          </div>
        </div>
      </section>

      <section className="page-section page-section--compact">
        <div className="container">
          <div className="section-head">
            <h2 className="section-head__title" style={{ fontSize: '1.5rem' }}>
              Other modes
            </h2>
            <ButtonRouterLink variant="ghost" size="sm" to="/gamemodes">
              Compare all modes
            </ButtonRouterLink>
          </div>
          <div className="related-realms">
            {others.map((other) => (
              <Link key={other.id} to={`/gamemodes/${other.id}`} className="mc-panel realm-card realm-link-card">
                <div className="realm-media">
                  <img
                    src={REALM_MEDIA[other.imageKey].src}
                    width={REALM_MEDIA[other.imageKey].width}
                    height={REALM_MEDIA[other.imageKey].height}
                    alt={other.imageAlt}
                    decoding="async"
                  />
                </div>
                <div className="realm-card__body">
                  <div>
                    <h3>{other.name}</h3>
                    <p style={{ marginTop: 8, fontSize: 14 }}>{other.summary}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
