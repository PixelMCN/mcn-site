import { BANNER_MEDIA } from '../assets/media';
import { ButtonRouterLink } from '../components/Button';
import { RuleCategoryArt } from '../components/MinecraftArt';
import { PageBanner } from '../components/PageBanner';
import { SERVER_RULES } from '../data/siteContent';
import { usePageMeta } from '../hooks/usePageMeta';

export function RulesPage() {
  usePageMeta(
    'Rules',
    'Server rules, fair play guidelines, and enforcement policies for MazecraftMC Network.'
  );

  return (
    <>
      <PageBanner
        eyebrow="Rules"
        title="Server Rules"
        lead="These rules apply in every mode and in public chat."
        image={BANNER_MEDIA.rules}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Rules' }]}
        action={
          <ButtonRouterLink variant="iron" size="sm" to="/support">
            Submit an appeal
          </ButtonRouterLink>
        }
      />

      <section className="page-section surface-deepslate">
        <div className="container rules-layout">
          <aside className="rules-index" aria-label="Jump to rule">
            <h2>Quick index</h2>
            <ul>
              {SERVER_RULES.map((item, idx) => (
                <li key={item.id}>
                  <a href={`#${item.id}`}>
                    <span>{String(idx + 1).padStart(2, '0')}</span>
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </aside>

          <div>
            {SERVER_RULES.map((item, idx) => (
              <article key={item.id} id={item.id} className="rule-article">
                <RuleCategoryArt category={item.category} />
                <div>
                  <div className="rule-article__meta">
                    <span className="mc-eyebrow mc-eyebrow--iron">
                      Rule {String(idx + 1).padStart(2, '0')} &middot; {item.category}
                    </span>
                    <span className="mc-tag">{item.penalty}</span>
                  </div>
                  <h2>{item.title}</h2>
                  <p>{item.explanation}</p>
                </div>
              </article>
            ))}

            <div className="mc-panel mc-panel--raised appeal-callout" style={{ marginTop: 32 }}>
              <div>
                <h2>Think a ban or mute was a mistake?</h2>
                <p className="mc-muted">
                  Send an appeal on the Support page with your exact username and what happened.
                </p>
              </div>
              <ButtonRouterLink variant="gold" size="sm" to="/support">
                Open Support &amp; Appeals
              </ButtonRouterLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
