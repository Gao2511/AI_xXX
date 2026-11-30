import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildApp } from "./app.js";
import { JsonFileTeamRepository } from "./repository.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const port = Number(process.env["PORT"] ?? 4000);
const host = process.env["HOST"] ?? "0.0.0.0";
const dataSourcePath =
  process.env["DATA_SOURCE_PATH"] ??
  path.resolve(__dirname, "../data/team-data.json");
const corsOrigin = process.env["CORS_ORIGIN"] ?? true;

const repository = new JsonFileTeamRepository(dataSourcePath);
const app = await buildApp({
  repository,
  corsOrigin,
  logger: true,
});

try {
  await app.listen({ port, host });
} catch (err) {
  app.log.error(err);
  process.exit(1);
}
