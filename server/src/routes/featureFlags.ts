import { Router } from "express";
import { getFeatureFlags } from "../tasks/getFeatureFlags.ts";
import { setFeatureFlag } from "../tasks/setFeatureFlag.ts";
import { getUserEmail, requireUser } from "./requireUser.ts";

export const featureFlagsRouter = Router();

featureFlagsRouter.use((_req, res, next) => {
  res.set("Cache-Control", "no-store");
  next();
});

featureFlagsRouter.get("/", (_req, res) => {
  res.json({ flags: getFeatureFlags() });
});

featureFlagsRouter.put<"/:name">("/:name", requireUser, (req, res) => {
  const value: unknown = req.body?.value;
  if (typeof value !== "boolean") {
    res.status(400).json({ error: "invalid-value" });
    return;
  }

  const result = setFeatureFlag(getUserEmail(res), req.params.name, value);
  if (result.error) {
    res.status(404).json({ error: result.error });
    return;
  }
  res.json({ name: result.name, value: result.value });
});
