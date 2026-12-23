import { BANNER_MEDIA } from '../assets/media';
import { Button, ButtonLink } from '../components/Button';
import { CrateChestArt, MazeCoinArt, VoteKeyArt } from '../components/MinecraftArt';
import { PageBanner } from '../components/PageBanner';
import { NETWORK_CONFIG } from '../config/network';
import { VOTE_SITES } from '../data/siteContent';
import { usePageMeta } from '../hooks/usePageMeta';

export function VotePage() {
  usePageMeta(
    'Vote',
    'Support MazecraftMC Network on daily voting sites and earn Vote Keys and Maze Coins in-game.'
  );

  return (
    <>
      <PageBanner
        eyebrow="Voting"
        title="Vote for MazecraftMC"
        lead="Vote once a day on each site below to earn Vote Keys and Maze Coins in-game."
        image={BANNER_MEDIA.vote}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Vote' }]}
      />

      <section className="page-section surface-deepslate">
        <div className="container">
          {/* Visual Minecraft Reward Pedestals */}
          <div className="reward-pedestals" aria-label="In-game voting rewards">
            <div className="reward-pedestal">
              <VoteKeyArt />
              <div>
                <span className="reward-pedestal__val">1x Vote Key</span>
                <span className="reward-pedestal__label">Per voting site, each day</span>
              </div>
            </div>
            <div className="reward-pedestal">
              <MazeCoinArt />
              <div>
                <span className="reward-pedestal__val">250 Maze Coins</span>
                <span className="reward-pedestal__label">Added to your in-game balance</span>
              </div>
            </div>
            <div className="reward-pedestal">
              <CrateChestArt size="md" />
              <div>
                <span className="reward-pedestal__val">Crate drops</span>
                <span className="reward-pedestal__label">Open keys at lobby spawn crates</span>
              </div>
            </div>
          </div>

          {/* Distinct Voting Site Cards (no database rows or fake verified checkboxes!) */}
          <div className="vote-cards-grid">
            {VOTE_SITES.map((site) => (
              <article key={site.id} className="mc-panel vote-card">
                <div>
                  <div className="vote-card__head">
                    <span className="rule-detail-num">{site.index}</span>
                    <VoteKeyArt />
                  </div>
                  <h3>{site.name}</h3>
                  <p className="mc-muted" style={{ marginTop: 8 }}>
                    Reward: <strong style={{ color: 'var(--iron-100)' }}>{site.rewardSummary}</strong>
                  </p>
                </div>

                <div className="vote-card__actions">
                  {site.url ? (
                    <ButtonLink
                      variant="emerald"
                      block
                      href={site.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Vote on {site.name}
                    </ButtonLink>
                  ) : (
                    <Button variant="iron" block disabled>
                      Voting link coming soon
                    </Button>
                  )}
                </div>
              </article>
            ))}
          </div>

          {/* Clear 3-step claiming guide */}
          <div className="vote-steps-bar">
            <div className="vote-step-item">
              <span className="highlight-item__num">01</span>
              <h3>Pick a voting site</h3>
              <p className="mc-muted">Open any active listing above once per day.</p>
            </div>
            <div className="vote-step-item">
              <span className="highlight-item__num">02</span>
              <h3>Type your username</h3>
              <p className="mc-muted">
                Enter your exact Java name, or your Bedrock tag with the leading dot.
              </p>
            </div>
            <div className="vote-step-item">
              <span className="highlight-item__num">03</span>
              <h3>Log in for your rewards</h3>
              <p className="mc-muted">
                Keys and coins queue for your next login on <code>{NETWORK_CONFIG.serverHost}</code>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
