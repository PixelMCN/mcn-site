import { useState } from 'react';
import { BANNER_MEDIA } from '../assets/media';
import { AlertNotice } from '../components/AlertNotice';
import { Button, ButtonLink } from '../components/Button';
import { CheckIcon } from '../components/Icons';
import { CrateChestArt, RankCrestArt, VoteKeyArt } from '../components/MinecraftArt';
import { Modal } from '../components/Modal';
import { PageBanner } from '../components/PageBanner';
import { NETWORK_CONFIG } from '../config/network';
import { RANK_COMPARISON_ROWS, RANK_TIERS } from '../data/siteContent';
import { usePageMeta } from '../hooks/usePageMeta';
import type { RankTierPreview } from '../types/minecraft';

export function StorePage() {
  usePageMeta(
    'Store',
    'Compare Maze+, MVP, and VIP ranks, cosmetic perks, and vault keys for MazecraftMC Network.'
  );

  const [selectedTier, setSelectedTier] = useState<RankTierPreview | null>(null);
  const [loreOpen, setLoreOpen] = useState(false);

  return (
    <>
      <PageBanner
        eyebrow="Shop"
        title="Store & Ranks"
        lead="Optional lifetime ranks and cosmetics that help cover hosting costs. None of them sell combat advantages."
        image={BANNER_MEDIA.store}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Store' }]}
        action={
          NETWORK_CONFIG.storeUrl ? (
            <ButtonLink
              variant="gold"
              size="sm"
              href={NETWORK_CONFIG.storeUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open Web Store
            </ButtonLink>
          ) : undefined
        }
      />

      <section className="page-section surface-deepslate">
        <div className="container">
          <div className="store-tiers">
            {RANK_TIERS.map((tier) => (
              <article
                key={tier.id}
                className={`mc-panel shop-tier-card shop-tier-card--${tier.id}${
                  tier.featured ? ' store-tier--featured' : ''
                }`}
              >
                <div className="shop-tier-card__pedestal">
                  <div>
                    <span className={`mc-rank mc-rank--${tier.badgeTone}`}>{tier.badgeLabel}</span>
                    <h2 className="shop-tier-card__title" style={{ marginTop: 10 }}>
                      {tier.name}
                    </h2>
                    <div className="store-tier__price" style={{ marginBottom: 0 }}>
                      {tier.priceLabel} <span>USD one-time</span>
                    </div>
                  </div>
                  <RankCrestArt tier={tier.id} />
                </div>

                <div className="shop-tier-card__body">
                  <div>
                    <p className="store-tier__summary">{tier.summary}</p>
                    <ul className="perk-list">
                      {tier.perks.map((perk) => (
                        <li key={perk}>
                          <CheckIcon />
                          <span>{perk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {NETWORK_CONFIG.storeUrl ? (
                    <Button
                      variant={tier.id === 'maze' ? 'gold' : tier.id === 'mvp' ? 'diamond' : 'iron'}
                      block
                      onClick={() => setSelectedTier(tier)}
                    >
                      Select {tier.name}
                    </Button>
                  ) : (
                    <Button variant="iron" block disabled>
                      Checkout opening soon
                    </Button>
                  )}
                </div>
              </article>
            ))}
          </div>

          {!NETWORK_CONFIG.storeUrl ? (
            <div style={{ marginTop: 24 }}>
              <AlertNotice
                tone="gold"
                tag="Store notice"
                title="Checkout is closed right now"
                body="Ranks, perks, and prices listed above are not final until the store opens. Nothing is charged on this site."
              />
            </div>
          ) : null}
        </div>
      </section>

      {/* Cosmetic Vault Items + Chat Prefix Preview + Perk Comparison */}
      <section className="page-section">
        <div className="container store-extras">
          <div>
            <h2 style={{ fontSize: '1.75rem', marginBottom: 16 }}>What each rank includes</h2>
            <div className="mc-panel board-table-wrap">
              <table className="mc-table" aria-label="Comparison of VIP, MVP, and Maze+ ranks">
                <thead>
                  <tr>
                    <th scope="col">Perk</th>
                    <th scope="col">VIP</th>
                    <th scope="col">MVP</th>
                    <th scope="col">Maze+</th>
                  </tr>
                </thead>
                <tbody>
                  {RANK_COMPARISON_ROWS.map((row) => (
                    <tr key={row.label}>
                      <td style={{ color: 'var(--iron-100)', fontWeight: 500 }}>{row.label}</td>
                      <td>{row.vip}</td>
                      <td>{row.mvp}</td>
                      <td style={{ color: 'var(--gold-200)' }}>{row.maze}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mc-panel mc-panel--raised lore-panel">
            <h3>Crates and chat tags</h3>
            <div className="loot-showcase">
              <CrateChestArt size="md" />
              <VoteKeyArt />
              <div>
                <strong style={{ display: 'block', color: 'var(--iron-100)' }}>
                  Golden Maze Key
                </strong>
                <span className="mc-muted" style={{ fontSize: 13 }}>
                  Cosmetic armor trims, banners, and trails
                </span>
              </div>
            </div>

            <div className="chat-preview-line" aria-label="In-game chat prefix example">
              <span className="mc-rank mc-rank--maze">Maze+</span>
              <strong>PlayerName:</strong>
              <span>Meet at <code>/warp labyrinth</code> in 5 minutes.</span>
            </div>

            <div className="mc-lore-wrap">
              <Button
                variant="iron"
                size="sm"
                aria-expanded={loreOpen}
                aria-controls="store-vault-lore"
                onClick={() => setLoreOpen((v) => !v)}
              >
                {loreOpen ? 'Hide item lore' : 'Inspect Vault Key lore'}
              </Button>
              {loreOpen ? (
                <div
                  id="store-vault-lore"
                  className="mc-tooltip"
                  role="region"
                  aria-label="Golden Maze Key details"
                >
                  <div className="mc-tooltip__title">Golden Maze Key</div>
                  <p className="mc-tooltip__lore">
                    Opens the Seasonal Vault at <code>/warp crates</code> for guild banners, chat
                    trails, and armor trims.
                  </p>
                  <div className="mc-tooltip__meta">
                    <span className="mc-tooltip__positive">Cosmetic only</span>
                    <span>Rarity: Legendary</span>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      <Modal
        open={Boolean(selectedTier)}
        title={`Confirm ${selectedTier?.name ?? ''} rank`}
        onClose={() => setSelectedTier(null)}
        footer={
          selectedTier ? (
            <>
              <Button variant="ghost" size="sm" onClick={() => setSelectedTier(null)}>
                Cancel
              </Button>
              {NETWORK_CONFIG.storeUrl ? (
                <ButtonLink
                  variant="gold"
                  size="sm"
                  href={NETWORK_CONFIG.storeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Continue to store
                </ButtonLink>
              ) : null}
            </>
          ) : null
        }
      >
        {selectedTier ? (
          <>
            <div className="mc-kv">
              <span>{selectedTier.name} lifetime</span>
              <b>{selectedTier.priceLabel} USD</b>
            </div>
            <p className="mc-muted">
              Confirm your exact Java or Bedrock username on the checkout page before completing a
              purchase.
            </p>
          </>
        ) : null}
      </Modal>
    </>
  );
}
