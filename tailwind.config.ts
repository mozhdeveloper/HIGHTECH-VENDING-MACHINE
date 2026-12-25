import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#000000",
        amber: { DEFAULT: "#FFB81C", deep: "#8A5A00" },
        cobalt: { DEFAULT: "#0A50B4", dark: "#063A86" },
        ice: "#E8F0F8",
        slate: "#4A5560",
        line: "#C9D3DC",
      },
      fontFamily: { sans: ["var(--font-archivo)", "system-ui", "sans-serif"] },
      maxWidth: { page: "80rem" },
    },
  },
  plugins: [],
};
export default config;
