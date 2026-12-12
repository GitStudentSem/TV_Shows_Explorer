import { json, Router } from "express";
import { authenticate } from "../tasks/authenticate.ts";
import { recordAnalyticsEvent } from "../tasks/recordAnalyticsEvent.ts";
import { readToken } from "./requireUser.ts";

export const analyticsRouter = Router();
const parseJson = json({ strict: false });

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
