import { Link } from 'react-router-dom';
import { BANNER_MEDIA, BRAND_LOGO } from '../assets/media';
import { Button } from '../components/Button';
import { CopyAddressBar } from '../components/CopyAddressBar';
import { CONNECTION_ADDRESSES, NETWORK_CONFIG } from '../config/network';

interface SiteFooterProps {
  copied: boolean;
  onCopyAddress: (address: string) => void;
  showCtaBand?: boolean;
}

export function SiteFooter({ copied, onCopyAddress, showCtaBand = true }: SiteFooterProps) {
  return (
    <>
      {showCtaBand ? (
        <section className="world-band" aria-labelledby="cta-band-heading">
          <img
            className="world-band__img"
            src={BANNER_MEDIA.cta.src}
            width={BANNER_MEDIA.cta.width}
            height={BANNER_MEDIA.cta.height}
            alt={BANNER_MEDIA.cta.alt}
            loading="lazy"
            decoding="async"
          />
          <div className="world-band__scrim" aria-hidden="true" />
          <div className="container world-band__content">
            <div className="world-band__copy">
              <h2 id="cta-band-heading">Add the server</h2>
              <p>
                Copy the address below and paste it into Minecraft Multiplayer on Java or Bedrock.
              </p>
            </div>
            <div className="world-band__actions">
              <CopyAddressBar
                address={CONNECTION_ADDRESSES.java}
                copied={copied}
                onCopy={onCopyAddress}
              />
              <Button
                variant="iron"
                onClick={() => onCopyAddress(CONNECTION_ADDRESSES.bedrockCombined)}
              >
                Copy Bedrock :{CONNECTION_ADDRESSES.bedrockPort}
              </Button>
            </div>
          </div>
        </section>
      ) : null}

      <footer className="site-footer">
        <div className="container">
          <div className="site-footer__grid">
            <div className="site-footer__brand">
              <Link to="/" aria-label={`${NETWORK_CONFIG.brandName} home`}>
                <img
                  className="site-footer__logo"
                  src={BRAND_LOGO.src}
                  width={BRAND_LOGO.width}
                  height={BRAND_LOGO.height}
                  alt={BRAND_LOGO.alt}
                  decoding="async"
                />
              </Link>
              <p className="mc-muted">
                Minecraft server with Survival SMP, Maze Dungeons, Skyblock, PvP Arena, and
                Creative Plots.
              </p>
              <code>{NETWORK_CONFIG.serverHost}</code>
            </div>

            <div>
              <h3>Play</h3>
              <ul className="site-footer__list">
                <li>
                  <Link to="/gamemodes">Game Modes</Link>
                </li>
                <li>
                  <Link to="/leaderboards">Leaderboards</Link>
                </li>
                <li>
                  <Link to="/store">Store</Link>
                </li>
                <li>
                  <Link to="/vote">Vote</Link>
                </li>
              </ul>
            </div>

            <div>
              <h3>Network</h3>
              <ul className="site-footer__list">
                <li>
                  <Link to="/community">Community</Link>
                </li>
                <li>
                  <Link to="/rules">Rules</Link>
                </li>
                <li>
                  <Link to="/support">Support</Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="site-footer__legal">
            <span>
              Not an official Minecraft product. Not approved by or associated with Mojang or
              Microsoft.
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
