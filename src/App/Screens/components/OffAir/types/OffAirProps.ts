import type { ReactNode } from "react";

export interface OffAirProps {
  title: string;
  /** `alert` — для сбоя, о котором надо сообщить сразу, `status` — для остального. */
  role: "alert" | "status";
  children: ReactNode;
}
