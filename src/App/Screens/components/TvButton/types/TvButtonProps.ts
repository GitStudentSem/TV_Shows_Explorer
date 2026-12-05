import type { ComponentPropsWithoutRef } from "react";

export type TvButtonProps = Pick<
  ComponentPropsWithoutRef<"button">,
  "aria-pressed" | "children" | "disabled" | "onClick" | "type"
>;
