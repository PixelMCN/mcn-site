import { useState } from 'react';
import { BANNER_MEDIA } from '../assets/media';
import { Button } from '../components/Button';
import { RefreshIcon } from '../components/Icons';
import { TrophyCrownArt } from '../components/MinecraftArt';
import { PageBanner } from '../components/PageBanner';
import { StatusIndicator } from '../components/StatusIndicator';
import { Tabs, type TabOption } from '../components/Tabs';
import { useAsyncResource } from '../hooks/useAsyncResource';
import { usePageMeta } from '../hooks/usePageMeta';
import { getNetworkProvider } from '../services';

type BoardRealm = 'All Realms' | 'Survival SMP' | 'Maze Dungeons' | 'Skyblock' | 'PvP Arena';

const REALM_TABS: ReadonlyArray<TabOption<BoardRealm>> = [
  { id: 'All Realms', label: 'All Realms' },
  { id: 'Survival SMP', label: 'Survival SMP' },
  { id: 'Maze Dungeons', label: 'Maze Dungeons' },
  { id: 'Skyblock', label: 'Skyblock' },
  { id: 'PvP Arena', label: 'PvP Arena' },
];

export function LeaderboardsPage() {
  usePageMeta(
    'Leaderboards',
    'Competitive rankings across Survival SMP, Maze Dungeons, Skyblock, and PvP Arena on MazecraftMC Network.'
  );

  const provider = getNetworkProvider();
  const [realm, setRealm] = useState<BoardRealm>('All Realms');
  const [sortBy, setSortBy] = useState<'rank' | 'score' | 'realm'>('rank');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const board = useAsyncResource(
    () => provider.getLeaderboard({ realm, sortBy, sortDir, page, pageSize }),
    [provider, realm, sortBy, sortDir, page],
    (res) => res.items.length === 0
  );

  const items = board.data?.items ?? [];
  const totalPages = board.data ? Math.max(1, Math.ceil(board.data.total / board.data.pageSize)) : 1;

  const first = items.find((r) => r.rank === 1) ?? null;
  const second = items.find((r) => r.rank === 2) ?? null;
  const third = items.find((r) => r.rank === 3) ?? null;

  const handleSort = (col: 'rank' | 'score' | 'realm') => {
    setPage(1);
    if (sortBy === col) {
      setSortDir((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortBy(col);
      setSortDir(col === 'score' ? 'desc' : 'asc');
    }
  };

  return (
    <>
      <PageBanner
        eyebrow="Standings"
        title="Leaderboards"
        lead="Season rankings for Survival SMP, Maze Dungeons, Skyblock, and PvP Arena."
        image={BANNER_MEDIA.leaderboards}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Leaderboards' }]}
        action={
          <Button
            variant="iron"
            size="sm"
            onClick={board.refresh}
            disabled={board.status === 'loading'}
          >
            {board.status === 'loading' ? (
              <span className="mc-spinner" aria-hidden="true" />
            ) : (
              <RefreshIcon />
            )}
            <span>{board.status === 'loading' ? 'Checking' : 'Refresh'}</span>
          </Button>
        }
      />

      <section className="page-section surface-deepslate">
        <div className="container">
          <div className="board-controls">
            <Tabs
              ariaLabel="Filter leaderboard by realm"
              options={REALM_TABS}
              activeId={realm}
              onChange={(next) => {
                setRealm(next);
                setPage(1);
              }}
              idPrefix="lb-realm"
            />
          </div>

          <div
            id={`lb-realm-panel-${realm}`}
            role="tabpanel"
            aria-labelledby={`lb-realm-tab-${realm}`}
          >
            {/* Champion Podium Pedestals */}
            <div className="podium-grid" aria-label="Top three positions">
              <div className="podium-slot podium-slot--second">
                <TrophyCrownArt place={2} />
                <span className="podium-slot__place">2nd Place</span>
                <span className="podium-slot__name">{second ? second.username : '--'}</span>
                <span className="podium-slot__score">
                  {second ? `${second.score.toLocaleString()} pts` : 'Awaiting standings'}
                </span>
              </div>

              <div className="podium-slot podium-slot--first">
                <TrophyCrownArt place={1} />
                <span className="podium-slot__place">1st Place Champion</span>
                <span className="podium-slot__name">{first ? first.username : '--'}</span>
                <span className="podium-slot__score">
                  {first ? `${first.score.toLocaleString()} pts` : 'Awaiting standings'}
                </span>
              </div>

              <div className="podium-slot podium-slot--third">
                <TrophyCrownArt place={3} />
                <span className="podium-slot__place">3rd Place</span>
                <span className="podium-slot__name">{third ? third.username : '--'}</span>
                <span className="podium-slot__score">
                  {third ? `${third.score.toLocaleString()} pts` : 'Awaiting standings'}
                </span>
              </div>
            </div>

            {items.length > 0 ? (
              <>
                <div className="mc-panel board-table-wrap">
                  <table className="mc-table" aria-label="Player rankings">
                    <thead>
                      <tr>
                        <th scope="col">
                          <button type="button" onClick={() => handleSort('rank')}>
                            Rank {sortBy === 'rank' ? (sortDir === 'asc' ? '↑' : '↓') : ''}
                          </button>
                        </th>
                        <th scope="col">Player</th>
                        <th scope="col">
                          <button type="button" onClick={() => handleSort('realm')}>
                            Realm {sortBy === 'realm' ? (sortDir === 'asc' ? '↑' : '↓') : ''}
                          </button>
                        </th>
                        <th scope="col" className="num">
                          <button type="button" onClick={() => handleSort('score')}>
                            Score {sortBy === 'score' ? (sortDir === 'asc' ? '↑' : '↓') : ''}
                          </button>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {items.map((row) => (
                        <tr key={`${row.realm}-${row.username}`}>
                          <td>{row.rank}</td>
                          <td>
                            <span className="player-cell">
                              <span className="player-initial" aria-hidden="true">
                                {row.avatarSeed}
                              </span>
                              <span>{row.username}</span>
                            </span>
                          </td>
                          <td>{row.realm}</td>
                          <td className="num">{row.score.toLocaleString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="board-footer">
                  <span className="mc-muted">
                    Showing {items.length} of {board.data?.total ?? 0} players
                  </span>
                  <nav className="mc-pages" aria-label="Leaderboard pagination">
                    <button
                      type="button"
                      className="mc-page"
                      disabled={page <= 1}
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                    >
                      Prev
                    </button>
                    {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((num) => (
                      <button
                        key={num}
                        type="button"
                        className="mc-page"
                        aria-current={num === page ? 'page' : undefined}
                        onClick={() => setPage(num)}
                      >
                        {num}
                      </button>
                    ))}
                    <button
                      type="button"
                      className="mc-page"
                      disabled={page >= totalPages}
                      onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    >
                      Next
                    </button>
                  </nav>
                </div>
              </>
            ) : (
              <div className="mc-panel mc-state-box" style={{ justifyItems: 'center', textAlign: 'center' }}>
                <StatusIndicator
                  state={board.status === 'error' ? 'offline' : 'unavailable'}
                  label={
                    board.status === 'loading'
                      ? 'Checking standings...'
                      : 'Season rankings unavailable'
                  }
                />
                <h2 className="mc-state-box__title" style={{ fontSize: 20 }}>
                  {board.status === 'error'
                    ? 'Could not load rankings'
                    : `No rankings posted for ${realm} yet`}
                </h2>
                <p className="mc-muted" style={{ maxWidth: 460 }}>
                  Player scores show up here once live standings update for the current season.
                </p>
                {board.status === 'error' ? (
                  <Button variant="iron" size="sm" onClick={board.refresh}>
                    Try again
                  </Button>
                ) : null}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
