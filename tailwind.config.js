/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Executive 3-Colour System: Dark Blue, White & Crisp Neutrals, Accent Gold
        navy: {
          primary: "#0B1F3A",
          surface: "#122B4D",
          deep: "#08162B",
          border: "#1E3A5F",
        },
        neutral: {
          white: "#FFFFFF",
          offwhite: "#F6F8FB",
          border: "#DCE3EC",
          navy: "#0B1F3A",
          muted: "#475569",
        },
        gold: {
          DEFAULT: "#C8A24D",
          hover: "#DFBE6F",
          soft: "#F9F5EB",
          dark: "#8F6F28",
        },
        // Mapped tokens for clean inheritance across components
        zivaro: {
          navy: "#0B1F3A",
          midnight: "#122B4D",
          deep: "#08162B",
          slate: "#475569",
          ice: "#F9F5EB",
          electric: "#C8A24D",
          bg: "#F6F8FB",
          white: "#FFFFFF",
        },
      },
      fontFamily: {
        sans: ['"Exo"', 'sans-serif'],
        exo: ['"Exo"', 'sans-serif'],
      },
      letterSpacing: {
        'tightest': '-0.035em',
        'tighter-editorial': '-0.02em',
        'wide-editorial': '0.12em',
        'widest-editorial': '0.18em',
        'subscript': '0.24em',
      },
      boxShadow: {
        'glow-electric': '0 0 24px rgba(200, 162, 77, 0.4)',
        'glow-subtle': '0 0 16px rgba(200, 162, 77, 0.25)',
        'editorial-card': '0 8px 30px rgba(11, 31, 58, 0.06)',
        'editorial-hover': '0 16px 40px rgba(11, 31, 58, 0.12)',
        'dropdown': '0 14px 36px rgba(11, 31, 58, 0.14)',
      },
      maxWidth: {
        '8xl': '88rem',
      },
    },
  },
  plugins: [],
}
