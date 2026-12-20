import { useEffect, useState } from "react";
import { Clock, Heart, Eye, Star } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { getErrorMessage, getStatistics } from "../api/movies";
import { EmptyState, ErrorState, LoadingState } from "../components/PageStates";
import StatCard from "../components/StatCard";
import usePageTitle from "../hooks/usePageTitle";
import { formatMonth, formatWatchTime } from "../utils/formatters";

const palette = ["#E50914", "#FACC15", "#3B82F6", "#22C55E", "#A855F7", "#F97316"];
const axisTick = { fill: "#D1D5DB", fontSize: 12 };
const tooltipStyle = {
  backgroundColor: "#111827",
  border: "1px solid #374151",
  borderRadius: "0.5rem",
  color: "#F9FAFB",
};

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;

  return (
    <div style={tooltipStyle} className="px-3 py-2 text-sm">
      {label && <p className="font-semibold">{label}</p>}
      {payload.map((item) => (
        <p key={item.dataKey ?? item.name} style={{ color: item.color }}>
          {item.name}: {item.value}
        </p>
      ))}
    </div>
  );
}

export default function StatisticsPage() {
  usePageTitle("Statistics");
  const [statistics, setStatistics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retryToken, setRetryToken] = useState(0);

  useEffect(() => {
    let active = true;

    getStatistics()
      .then((data) => {
        if (active) setStatistics(data);
      })
      .catch((err) => {
        if (active) setError(getErrorMessage(err));
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [retryToken]);

  const handleRetry = () => {
    setLoading(true);
    setError(null);
    setRetryToken((current) => current + 1);
  };

  if (loading) return <LoadingState />;
  if (error) return <ErrorState message={error} onRetry={handleRetry} />;

  if (statistics.totalMovies === 0) {
    return (
      <div>
        <h1 className="text-2xl font-bold text-foreground">Statistics</h1>
        <div className="mt-6">
          <EmptyState
            title="No statistics yet"
            message="Add movies to start seeing your viewing statistics."
            actionLabel="Add movie"
            actionTo="/movies/new"
          />
        </div>
      </div>
    );
  }

  const genreData = statistics.genreDistribution ?? [];
  const activityData = (statistics.viewingActivity ?? []).map((item) => ({
    ...item,
    label: formatMonth(item.month),
  }));
  const mostCommonGenre = [...genreData].sort((a, b) => b.count - a.count)[0];

  return (
    <div>
      <h1 className="text-2xl font-bold text-foreground">Statistics</h1>

      <section className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={Clock}
          label="Total watch time"
          value={formatWatchTime(statistics.totalWatchTime)}
        />
        <StatCard
          icon={Star}
          label="Average rating"
          value={statistics.averageRating ?? "N/A"}
          hint={statistics.averageRating === null ? "No ratings yet" : "Out of 10"}
        />
        <StatCard
          icon={Eye}
          label="Watched"
          value={statistics.watchedCount}
        />
        <StatCard
          icon={Heart}
          label="Favorites"
          value={statistics.favoriteCount}
        />
      </section>

      <section className="mt-8 rounded-xl bg-surface p-5 md:p-6">
        <h2 className="text-xl font-semibold text-foreground">Genre distribution</h2>
        {genreData.length > 0 ? (
          <>
            <div
              role="img"
              aria-label="Pie chart of movie genres"
              className="mt-4 h-80 min-w-0"
            >
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={genreData}
                    dataKey="count"
                    nameKey="genre"
                    cx="50%"
                    cy="50%"
                    innerRadius="55%"
                    outerRadius="82%"
                    paddingAngle={2}
                  >
                    {genreData.map((item, index) => (
                      <Cell
                        key={item.genre}
                        fill={palette[index % palette.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip content={<ChartTooltip />} />
                  <Legend
                    wrapperStyle={{ color: "#D1D5DB", paddingTop: "1rem" }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <ul className="mt-4 grid gap-2 text-sm text-gray-300 sm:grid-cols-2">
              {genreData.map((item, index) => (
                <li key={item.genre} className="flex items-center gap-2">
                  <span
                    className="h-3 w-3 rounded-sm"
                    style={{ backgroundColor: palette[index % palette.length] }}
                  />
                  {item.genre}: {item.count}
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p className="mt-4 text-gray-400">No genre data available.</p>
        )}
      </section>

      <section className="mt-8 rounded-xl bg-surface p-5 md:p-6">
        <h2 className="text-xl font-semibold text-foreground">Viewing activity</h2>
        {activityData.length > 0 ? (
          <div
            role="img"
            aria-label="Bar chart of watched movies per month"
            className="mt-4 h-80 min-w-0"
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={activityData}>
                <CartesianGrid stroke="#374151" strokeDasharray="3 3" />
                <XAxis dataKey="label" tick={axisTick} />
                <YAxis allowDecimals={false} tick={axisTick} />
                <Tooltip content={<ChartTooltip />} />
                <Bar
                  dataKey="count"
                  name="Watched movies"
                  fill="#E50914"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <p className="mt-4 text-gray-400">
            No watched movies yet. Mark a movie as watched to see activity.
          </p>
        )}
      </section>

      <p className="mt-6 rounded-xl bg-surface p-4 text-foreground">
        {mostCommonGenre
          ? `Most common genre: ${mostCommonGenre.genre} (${mostCommonGenre.count} movies)`
          : "No genre insight available yet."}
      </p>
    </div>
  );
}
