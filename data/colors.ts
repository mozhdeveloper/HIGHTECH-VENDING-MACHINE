// Machine colors offered in the design tool. `stage` is the background behind the
// machine at the top of the home page; colors without one are not shown there.
export type MachineColor = { name: string; hex: string; stage?: string };

export const COLORS: MachineColor[] = [
  { name: "Black", hex: "#141414", stage: "#FFB81C" },
  { name: "Blue", hex: "#0A50B4", stage: "#BFD9F5" },
  { name: "Red", hex: "#D7263D", stage: "#FFD3CC" },
  { name: "Green", hex: "#1B7F5C", stage: "#CBE9DB" },
  { name: "Pink", hex: "#F48FB1", stage: "#FFE1EA" },
  { name: "White", hex: "#F4F4F2", stage: "#9CC7F2" },
  { name: "Silver", hex: "#B9BEC4" },
  { name: "Sky blue", hex: "#7CC4F2" },
  { name: "Mint", hex: "#9EDDC5" },
  { name: "Yellow", hex: "#FFB81C" },
  { name: "Orange", hex: "#F26A1B" },
  { name: "Purple", hex: "#5B3A9B" },
];

/** True when white lettering reads better than black on this color. */
export function isDark(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return r * 0.299 + g * 0.587 + b * 0.114 < 150;
}
