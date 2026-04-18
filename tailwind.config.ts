import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        cinzel: ["var(--font-cinzel)", "serif"],
        lato:   ["var(--font-lato)", "sans-serif"],
      },
      colors: {
        gold:      "#C9A84C",
        "gold-dim":"#8A6B28",
        bg:        "#0D0D12",
        "bg-card": "#13131A",
        "bg-alt":  "#0A0A10",
        line:      "#1E1E2A",
      },
    },
  },
  plugins: [],
};

export default config;
