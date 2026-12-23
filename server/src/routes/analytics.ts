import { json, Router } from "express";
import { authenticate } from "../tasks/authenticate.ts";
import { getAnalyticsHistory } from "../tasks/getAnalyticsHistory.ts";
import { getAnalyticsSubjects } from "../tasks/getAnalyticsSubjects.ts";
import { recordAnalyticsEvent } from "../tasks/recordAnalyticsEvent.ts";
import { readToken, requireUser } from "./requireUser.ts";

export const analyticsRouter = Router();
const parseJson = json({
  strict: false,
  // A string sent via Beacon has the text/plain media type.
  type: ["application/json", "text/plain"],
  limit: "64kb",
});

analyticsRouter.use(
  "/subjects",
  (_req, res, next) => {
    res.set("Cache-Control", "no-store");
    next();
  },
  requireUser,
);

analyticsRouter.get("/subjects", (_req, res) => {
  res.json({ subjects: getAnalyticsSubjects() });
});

analyticsRouter.get<"/subjects/:subjectId/events">(
  "/subjects/:subjectId/events",
  (req, res) => {
    const result = getAnalyticsHistory(req.params.subjectId);
    if (result.error) {
      res.status(404).json({ error: result.error });
      return;
    }
    res.json({ events: result.events });
  },
);

analyticsRouter.post("/events", (req, res) => {
  const token = readToken(req);
  const authorEmail = token === null ? null : authenticate(token);
  if (token !== null && authorEmail === null) {
    res.status(401).json({ error: "unauthorized" });
    return;
  }

  parseJson(req, res, (error?: unknown) => {
    if (error) {
      res.status(400).json({ error: "invalid-event" });
      return;
    }

    const body: unknown = req.body;
    const result = recordAnalyticsEvent({
      source: "client",
      body,
      authorEmail,
    });
    if (result.error) {
      res.status(400).json({ error: result.error });
      return;
    }
    res.status(204).end();
  });
});
