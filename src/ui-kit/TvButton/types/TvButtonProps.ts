import type { ComponentPropsWithoutRef } from "react";

export type TvButtonProps = Pick<
  ComponentPropsWithoutRef<"button">,
  "aria-label" | "aria-pressed" | "children" | "disabled" | "onClick" | "type"
>;
