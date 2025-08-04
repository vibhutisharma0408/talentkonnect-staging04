import LeaderboardTable from './components/LeaderboardTable';
import SpotlightCarousel from './components/SpotlightCarousel';

export default function LeaderboardPage() {
  return (
    <main className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Leaderboard & Spotlight</h1>
      <SpotlightCarousel />
      <LeaderboardTable />
    </main>
  );
}
