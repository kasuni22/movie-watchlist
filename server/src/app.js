import express from "express";
import cors from "cors";
import movieRoutes from "./routes/movies.js";
import statisticsRoutes from "./routes/statistics.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Movie Watchlist API is running" });
});

app.use("/api/movies", movieRoutes);
app.use("/api/statistics", statisticsRoutes);

app.use((req, res) => {
  res.status(404).json({ errors: ["Route not found"] });
});

app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed")
    return res.status(400).json({ errors: ["Invalid JSON"] });
  console.error(err);
  res.status(500).json({ errors: ["Something went wrong on the server"] });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});