import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/app/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#FAF7F2", // Latar belakang utama
        sand: "#F1ECE1", // Latar belakang kartu / panel sekunder
        "sand-border": "#E2DBD0", // Border halus untuk kartu
        charcoal: "#1F2421", // Teks utama
        slate: "#5C635E", // Teks sekunder
        forest: "#2D5A4C", // Aksen utama (Deep Forest Green)
        terracotta: "#C85A32", // Aksen sekunder (hover, status aktif, highlight)
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(31, 36, 33, 0.04), 0 4px 12px rgba(31, 36, 33, 0.04)",
      },
    },
  },
  plugins: [],
};

export default config;
