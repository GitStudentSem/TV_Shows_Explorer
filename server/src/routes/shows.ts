import { Router } from "express";
import { getBookingOptions } from "../tasks/getBookingOptions.ts";
import { searchShows } from "../tasks/searchShows/index.ts";
import { ERROR_STATUS } from "./errorStatus.ts";
import { noStore } from "./noStore.ts";
import { getUserEmail, requireUser } from "./requireUser.ts";

/** GET /api/shows?q=&genre=&page= — разбирает параметры и отдаёт результат задачи. */
export const showsRouter = Router();

showsRouter.get("/", async (req, res) => {
  const { q, genre, page } = req.query;

  const result = await searchShows({
    term: typeof q === "string" ? q : "",
    genre: typeof genre === "string" && genre ? genre : null,
    page: Number(page) || 1,
  });

  if (result.error) {
    res.status(ERROR_STATUS[result.error]).json({ error: result.error });
    return;
  }
  res.json(result.data);
});

showsRouter.get<"/:showId/booking-options">(
  "/:showId/booking-options",
  noStore,
  requireUser,
  async (req, res) => {
    const { showId } = req.params;
    const id = /^\d+$/.test(showId) ? Number(showId) : NaN;
    const result = await getBookingOptions(getUserEmail(res), id);
    if (result.error) {
      res.status(ERROR_STATUS[result.error]).json({ error: result.error });
      return;
    }
    res.json(result.options);
  },
);
