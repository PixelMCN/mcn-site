import { useMemo, useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { BANNER_MEDIA } from '../assets/media';
import { Button, ButtonRouterLink } from '../components/Button';
import { PageBanner } from '../components/PageBanner';
import { Tabs, type TabOption } from '../components/Tabs';
import { NETWORK_CONFIG } from '../config/network';
import { REALMS_CATALOG, REALM_META, type RealmDirectoryMeta } from '../data/siteContent';
import { usePageMeta } from '../hooks/usePageMeta';
import type { LayoutContext } from '../layout/SiteLayout';

type PlayStyleFilter = 'all' | RealmDirectoryMeta['playStyle'];

const STYLE_TABS: ReadonlyArray<TabOption<PlayStyleFilter>> = [
  { id: 'all', label: 'All modes' },
  { id: 'solo', label: 'Claims & trading' },
  { id: 'coop', label: 'Party runs' },
  { id: 'progression', label: 'Island grind' },
  { id: 'combat', label: 'Arena duels' },
  { id: 'building', label: 'Freebuild' },
];

export function GameModesPage() {
  usePageMeta(
    'Compare Game Modes',
    'Compare Survival SMP, Maze Dungeons, Skyblock, PvP Arena, and Creative Plots side by side on MazecraftMC.'
  );

  const { onCopyAddress } = useOutletContext<LayoutContext>();
  const [styleFilter, setStyleFilter] = useState<PlayStyleFilter>('all');

  const rows = useMemo(
    () =>
      styleFilter === 'all'
        ? REALMS_CATALOG
        : REALMS_CATALOG.filter((realm) => REALM_META[realm.id].playStyle === styleFilter),
    [styleFilter]
  );

  return (
    <>
      <PageBanner
        eyebrow="Directory"
        title="Compare Game Modes"
        lead="Check what each mode focuses on, which version it runs, and jump straight to its page or the full visual overview on the homepage."
        image={BANNER_MEDIA.gamemodes}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Game Modes' }]}
        action={
          <Button variant="gold" size="sm" onClick={() => onCopyAddress(NETWORK_CONFIG.serverHost)}>
            Copy {NETWORK_CONFIG.serverHost}
          </Button>
        }
      />

      <section className="page-section surface-deepslate">
        <div className="container">
          <div className="realms-toolbar">
            <Tabs
              ariaLabel="Filter modes by play style"
              options={STYLE_TABS}
              activeId={styleFilter}
              onChange={setStyleFilter}
              idPrefix="mode-compare"
            />
            <p className="mc-muted" aria-live="polite">
              Showing {rows.length} of {REALMS_CATALOG.length} modes
            </p>
          </div>

          <div
            id={`mode-compare-panel-${styleFilter}`}
            role="tabpanel"
            aria-labelledby={`mode-compare-tab-${styleFilter}`}
            className="mc-panel board-table-wrap"
          >
            <table className="mc-table mode-compare-table" aria-label="Game modes comparison table">
              <thead>
                <tr>
                  <th scope="col">Mode</th>
                  <th scope="col">Main focus</th>
                  <th scope="col">Best for</th>
                  <th scope="col">Java version</th>
                  <th scope="col">Tags</th>
                  <th scope="col" className="num">
                    Details
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((realm) => {
                  const meta = REALM_META[realm.id];
                  return (
                    <tr key={realm.id}>
                      <td>
                        <Link to={`/gamemodes/${realm.id}`} className="mode-table-link">
                          {realm.name}
                        </Link>
                      </td>
                      <td className="mode-table-wrap">{meta.mainFocus}</td>
                      <td className="mode-table-wrap">{meta.bestFor}</td>
                      <td className="mc-mono">{realm.versionLabel ?? NETWORK_CONFIG.referenceVersionRange}</td>
                      <td>
                        <div className="mc-tags">
                          {realm.tags.map((tag) => (
                            <span key={tag} className="mc-tag">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="num">
                        <ButtonRouterLink variant="iron" size="sm" to={`/gamemodes/${realm.id}`}>
                          Open
                        </ButtonRouterLink>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="mode-directory-foot">
            <div>
              <h2>Want the full screenshots and highlights?</h2>
              <p className="mc-muted">
                All five modes are laid out visually on the homepage, or you can open any row above
                for individual connection details.
              </p>
            </div>
            <div className="editorial-mode__actions">
              <ButtonRouterLink variant="gold" size="sm" to="/#modes">
                Back to showcase
              </ButtonRouterLink>
              <ButtonRouterLink variant="ghost" size="sm" to="/leaderboards">
                Leaderboards
              </ButtonRouterLink>
              <ButtonRouterLink variant="ghost" size="sm" to="/rules">
                Rules
              </ButtonRouterLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
