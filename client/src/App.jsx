import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Placeholder from "./components/Placeholder";
import AddMoviePage from "./pages/AddMoviePage";
import DashboardPage from "./pages/DashboardPage";
import EditMoviePage from "./pages/EditMoviePage";
import MovieDetailsPage from "./pages/MovieDetailsPage";
import MovieListPage from "./pages/MovieListPage";
import StatisticsPage from "./pages/StatisticsPage";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<DashboardPage />} />
        <Route
          path="movies"
          element={
            <MovieListPage
              title="All movies"
              emptyMessage="There are no movies in your watchlist yet."
              statusOptions={["PLANNED", "WATCHING", "WATCHED"]}
            />
          }
        />
        <Route path="movies/new" element={<AddMoviePage />} />
        <Route path="movies/:id" element={<MovieDetailsPage />} />
        <Route path="movies/:id/edit" element={<EditMoviePage />} />
        <Route
          path="watchlist"
          element={
            <MovieListPage
              title="Watchlist"
              emptyMessage="No movies are currently on your watchlist."
              filterFn={(movie) => movie.status !== "WATCHED"}
              statusOptions={["PLANNED", "WATCHING"]}
            />
          }
        />
        <Route
          path="watched"
          element={
            <MovieListPage
              title="Watched"
              emptyMessage="You have not watched any movies yet."
              filterFn={(movie) => movie.status === "WATCHED"}
              statusOptions={[]}
            />
          }
        />
        <Route
          path="favorites"
          element={
            <MovieListPage
              title="Favorites"
              emptyMessage="You have not added any favorite movies yet."
              filterFn={(movie) => movie.isFavorite}
              statusOptions={["PLANNED", "WATCHING", "WATCHED"]}
            />
          }
        />
        <Route path="statistics" element={<StatisticsPage />} />
        <Route path="*" element={<Placeholder title="Page not found" />} />
      </Route>
    </Routes>
  );
}