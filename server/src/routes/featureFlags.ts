import { Router } from "express";
import { getFeatureFlags } from "../tasks/getFeatureFlags.ts";
import { setFeatureFlag } from "../tasks/setFeatureFlag.ts";

export const featureFlagsRouter = Router();

featureFlagsRouter.use((_req, res, next) => {
  res.set("Cache-Control", "no-store");
  next();
});

featureFlagsRouter.get("/", (_req, res) => {
  res.json({ flags: getFeatureFlags() });
});

featureFlagsRouter.head("/:name/set", (_req, res) => {
  res.set("Allow", "GET").status(405).end();
});

featureFlagsRouter.get("/:name/set", (req, res) => {
  const query = new URLSearchParams(req.url.slice(req.path.length));
  const values = query.getAll("value");
  const [value] = values;
  if (values.length !== 1 || (value !== "true" && value !== "false")) {
    res.status(400).json({ error: "invalid-value" });
    return;
  }

  const result = setFeatureFlag(req.params.name, value === "true");
  if (result.error) {
    res.status(404).json({ error: result.error });
    return;
  }
  res.json({ name: result.name, value: result.value });
});
