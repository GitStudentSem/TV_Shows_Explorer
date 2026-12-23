import { BOOKING_FLAG, readFeatureFlag } from "../storage/featureFlags.ts";
import { getBookingSchedule } from "./getBookingSchedule.ts";
import { getBookingShow } from "./getBookingShow.ts";

export async function getBookingOptions(_email: string, showId: number) {
  if (!readFeatureFlag(BOOKING_FLAG)) return { error: "forbidden" } as const;
  if (!Number.isSafeInteger(showId) || showId <= 0) {
    return { error: "bad-request" } as const;
  }

  const result = await getBookingShow(showId);
  if (!readFeatureFlag(BOOKING_FLAG)) return { error: "forbidden" } as const;
  if (result.error) return result;

  return {
    error: null,
    options: { show: result.show, halls: getBookingSchedule(Date.now()) },
  };
}
