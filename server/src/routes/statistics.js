import { Router } from "express";
import { getAll } from "../services/movieStore.js";
import { calculateStatistics } from "../services/statistics.js";

const router = Router();

router.get("/", async (req, res) => {
  res.json(calculateStatistics(await getAll()));
});

export default router;