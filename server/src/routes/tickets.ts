import { json, Router } from "express";
import { createTicket } from "../tasks/createTicket/index.ts";
import { listUpcomingTickets } from "../tasks/listUpcomingTickets.ts";
import { ERROR_STATUS } from "./errorStatus.ts";
import { noStore } from "./noStore.ts";
import { getUserEmail, requireUser } from "./requireUser.ts";

export const ticketsRouter = Router();
const parseJson = json({ strict: false });

ticketsRouter.use(noStore, requireUser);

ticketsRouter.get("/", (_req, res) => {
  res.json(listUpcomingTickets(getUserEmail(res)));
});

ticketsRouter.post(
  "/",
  (req, res, next) => {
    parseJson(req, res, (error?: unknown) => {
      if (error) {
        res.status(400).json({ error: "bad-request" });
        return;
      }
      next();
    });
  },
  async (req, res) => {
    const body: unknown = req.body;
    const result = await createTicket(getUserEmail(res), body);
    if (result.error) {
      res.status(ERROR_STATUS[result.error]).json({ error: result.error });
      return;
    }
    res.status(result.created ? 201 : 200).json(result.ticket);
  },
);
