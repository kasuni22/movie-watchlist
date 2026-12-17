import { readFile, writeFile, rename, mkdir } from "node:fs/promises";
import path from "node:path";

const dataDir = path.join(import.meta.dirname, "../../data");
const filePath = path.join(dataDir, "movies.json");

export async function getAll() {
  try {
    return JSON.parse(await readFile(filePath, "utf-8"));
  } catch (err) {
    if (err.code === "ENOENT") return []; // no file yet
    throw err;
  }
}

async function saveAll(movies) {
  await mkdir(dataDir, { recursive: true });
  const tempPath = `${filePath}.tmp`;
  await writeFile(tempPath, JSON.stringify(movies, null, 2));
  await rename(tempPath, filePath); // atomic replace
}

// Run one change at a time, so two requests can't overwrite each other
let queue = Promise.resolve();

export function update(change) {
  const task = queue.then(async () => {
    const movies = await getAll();
    const result = change(movies);
    await saveAll(movies);
    return result;
  });
  queue = task.catch(() => {});
  return task;
}