export function calculateStatistics(movies) {
  const watched = movies.filter(m => m.status === "WATCHED");
  const ratings = movies.map(m => m.rating).filter(Number.isInteger);

  const genres = new Map();
  for (const m of movies) {
    const genre = m.genre || "Unknown";
    genres.set(genre, (genres.get(genre) ?? 0) + 1);
  }

  const months = new Map();
  for (const m of watched) {
    if (!m.watchedDate) continue;
    const month = m.watchedDate.slice(0, 7);
    months.set(month, (months.get(month) ?? 0) + 1);
  }

  return {
    totalMovies: movies.length,
    watchedCount: watched.length,
    watchlistCount: movies.length - watched.length,
    favoriteCount: movies.filter(m => m.isFavorite).length,
    averageRating: ratings.length
      ? Number((ratings.reduce((a, b) => a + b, 0) / ratings.length).toFixed(1))
      : null,
    totalWatchTime: watched.reduce((sum, m) => sum + (m.duration ?? 0), 0),
    genreDistribution: [...genres].map(([genre, count]) => ({ genre, count })),
    viewingActivity: [...months]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([month, count]) => ({ month, count })),
  };
}