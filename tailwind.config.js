/** @type {import('tailwindcss').Config} */
// Keep theme.extend.colors in sync with constants/theme.ts (single source for design system)
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        // Arc Raiders Wiki – retrofuturist palette
        background: "#180A1F",
        "background-alt": "#12121A",
        surface: "#1A1A22",
        "surface-elevated": "#252530",
        primary: "#E8A83C",
        "primary-light": "#F0B84A",
        secondary: "#6B7280",
        "secondary-light": "#9CA3AF",
        // text aliases for bg/text/border usage
        text: "#F4F4F5",
        "text-secondary": "#9CA3AF",
        border: "#2D2D38",
        success: "#22C55E",
        danger: "#EF4444",
        cream: "#EBE0CD",
        red: "#F70B19",
        yellow: "#F8C514",
        green: "#3AEE83",
        blue: "#88F1E7",
        epic: "#93648D",
      },
    },
  },
  plugins: [],
};
