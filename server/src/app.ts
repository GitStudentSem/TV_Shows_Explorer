import cors from "cors";
import express from "express";
import { analyticsRouter } from "./routes/analytics.ts";
import { authRouter } from "./routes/auth.ts";
import { favoritesRouter } from "./routes/favorites.ts";
import { featureFlagsRouter } from "./routes/featureFlags.ts";
import { healthRouter } from "./routes/health.ts";
import { showsRouter } from "./routes/shows.ts";
import { ticketsRouter } from "./routes/tickets.ts";

/** Сборка HTTP-приложения: общие middleware и роуты. Порт задаёт index.ts. */
export function createApp() {
  const app = express();

  // В проде разрешаем только домен клиента, локально — любой источник.
  app.use(cors({ origin: process.env.CORS_ORIGIN ?? true }));
  app.use("/api/analytics", analyticsRouter);
  app.use("/api/tickets", ticketsRouter);
  app.use(express.json());

  app.use("/api/health", healthRouter);
  app.use("/api/auth", authRouter);
  app.use("/api/shows", showsRouter);
  app.use("/api/favorites", favoritesRouter);
  app.use("/api/feature-flags", featureFlagsRouter);

  return app;
}
