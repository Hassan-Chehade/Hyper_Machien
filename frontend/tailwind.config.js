const { fontFamily } = require("tailwindcss/defaultTheme");

// The single source for colours, font and corner sizes
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: "#502EC3", hover: "#3D22A0", soft: "#EEEAFB" },
        accent: "#F5E60D",
        page: "#F7F7F9",
        surface: "#FFFFFF",
        ink: "#111827",
        muted: "#4B5563",
        line: "#E5E7EB",
        success: "#15803D",
        danger: "#B91C1C",
      },
      fontFamily: { sans: ['"Inter Variable"', ...fontFamily.sans] },
      borderRadius: { control: "8px", card: "12px" },
    },
  },
  plugins: [],
};
