import styles from "./Glyph.module.css";
import type { GlyphProps } from "./types/GlyphProps";

/** Значок-символ (✦, ✧, ←) рядом с текстом: крупнее текста и по центру строки. */
export function Glyph({ children }: GlyphProps) {
  return <span className={styles.glyph}>{children}</span>;
}
