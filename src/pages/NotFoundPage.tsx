import { ButtonRouterLink } from '../components/Button';
import { usePageMeta } from '../hooks/usePageMeta';

export function NotFoundPage() {
  usePageMeta('Page Not Found', 'The page you requested does not exist on MazecraftMC Network.');

  return (
    <section className="page-section">
      <div className="container">
        <div className="mc-panel mc-state-box" style={{ maxWidth: 560, padding: 36 }}>
          <span className="mc-eyebrow">404</span>
          <h1>Page not found</h1>
          <p className="mc-muted">
            That link may have moved or been mistyped. Return home or open Game Modes to keep
            browsing.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 8 }}>
            <ButtonRouterLink variant="gold" to="/">
              Back to Home
            </ButtonRouterLink>
            <ButtonRouterLink variant="iron" to="/gamemodes">
              Game Modes
            </ButtonRouterLink>
          </div>
        </div>
      </div>
    </section>
  );
}
