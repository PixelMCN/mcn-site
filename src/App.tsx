import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { SiteLayout } from './layout/SiteLayout';
import { CommunityPage } from './pages/CommunityPage';
import { GameModeDetailPage } from './pages/GameModeDetailPage';
import { GameModesPage } from './pages/GameModesPage';
import { HomePage } from './pages/HomePage';
import { LeaderboardsPage } from './pages/LeaderboardsPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { RulesPage } from './pages/RulesPage';
import { StorePage } from './pages/StorePage';
import { SupportPage } from './pages/SupportPage';
import { VotePage } from './pages/VotePage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<HomePage />} />
          <Route path="gamemodes" element={<GameModesPage />} />
          <Route path="gamemodes/:slug" element={<GameModeDetailPage />} />
          <Route path="leaderboards" element={<LeaderboardsPage />} />
          <Route path="store" element={<StorePage />} />
          <Route path="vote" element={<VotePage />} />
          <Route path="community" element={<CommunityPage />} />
          <Route path="rules" element={<RulesPage />} />
          <Route path="support" element={<SupportPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
