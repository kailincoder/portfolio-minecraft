import { BlockData } from "@/types/world";

const COLS = 5;
const ROWS = 4;
const SPACING = 2.5;

const palette = ["#8B5A2B", "#7CFC00", "#A9A9A9", "#DEB887", "#556B2F"];

export const blockLayout: BlockData[] = Array.from(
  { length: COLS * ROWS },
  (_, i) => {
    const col = i % COLS;
    const row = Math.floor(i / COLS);
    const x = (col - (COLS - 1) / 2) * SPACING;
    const z = (row - (ROWS - 1) / 2) * SPACING;
    return {
      id: `block-${i}`,
      position: [x, 0.5, z] as [number, number, number],
      color: palette[i % palette.length],
    };
  }
);
