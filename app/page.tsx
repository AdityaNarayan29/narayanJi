import { Navbar } from "@/components/shared/Navbar";
import { TodayCard } from "@/components/dashboard/TodayCard";
import { SeriesCard } from "@/components/dashboard/SeriesCard";
import { getAllSeries, getDayStatuses, getTodaysVideo, getStreak } from "@/lib/content";

export default function Dashboard() {
  const allSeries = getAllSeries();
  const todaysVideo = getTodaysVideo();
  const streak = getStreak();

  return (
    <div className="min-h-screen bg-zinc-950">
      <Navbar />
      <main className="container mx-auto px-4 py-6 space-y-6">
        {/* Today's Video */}
        {todaysVideo && (
          <TodayCard
            series={todaysVideo.series}
            day={todaysVideo.day}
            content={todaysVideo.content}
            streak={streak}
          />
        )}

        {/* All Series */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-zinc-100">All Series</h2>
          <div className="grid gap-4">
            {allSeries.map((series) => (
              <SeriesCard
                key={series.id}
                series={series}
                dayStatuses={getDayStatuses(series.id, series.totalDays)}
              />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
