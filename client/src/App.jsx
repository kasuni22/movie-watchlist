import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Placeholder from "./components/Placeholder";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Placeholder title="Dashboard" />} />
        <Route path="movies" element={<Placeholder title="All movies" />} />
        <Route path="movies/new" element={<Placeholder title="Add movie" />} />
        <Route path="movies/:id" element={<Placeholder title="Movie details" />} />
        <Route path="movies/:id/edit" element={<Placeholder title="Edit movie" />} />
        <Route path="watchlist" element={<Placeholder title="Watchlist" />} />
        <Route path="watched" element={<Placeholder title="Watched" />} />
        <Route path="favorites" element={<Placeholder title="Favorites" />} />
        <Route path="statistics" element={<Placeholder title="Statistics" />} />
        <Route path="*" element={<Placeholder title="Page not found" />} />
      </Route>
    </Routes>
  );
}