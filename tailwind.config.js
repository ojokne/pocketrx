/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        background: "hsl(0, 0%, 100%)", // White
        foreground: "hsl(210, 30%, 15%)", // Dark blue-gray
        card: "hsl(0, 0%, 100%)", // White
        "card-foreground": "hsl(210, 30%, 15%)", // Dark blue-gray
        popover: "hsl(0, 0%, 100%)", // White
        "popover-foreground": "hsl(210, 30%, 15%)", // Dark blue-gray

        // Pharmacy blue - trustworthy, medical, professional
        primary: "hsl(200, 70%, 40%)", // Pharmaceutical blue (#1A85C1)
        "primary-foreground": "hsl(0, 0%, 100%)", // White

        // Healing green - health, wellness
        secondary: "hsl(150, 50%, 40%)", // Medical green (#26996A)
        "secondary-foreground": "hsl(0, 0%, 100%)", // White

        muted: "hsl(210, 20%, 95%)", // Light blue-gray
        "muted-foreground": "hsl(210, 15%, 40%)", // Muted blue-gray

        // Subtle accent - for highlights, not overwhelming
        accent: "hsl(180, 70%, 45%)", // Teal (#26B6B6)
        "accent-foreground": "hsl(0, 0%, 100%)", // White

        destructive: "hsl(350, 90%, 50%)", // Medical-alert red
        "destructive-foreground": "hsl(0, 0%, 100%)", // White

        border: "hsl(210, 20%, 90%)", // Very light blue-gray
        input: "hsl(210, 20%, 90%)", // Very light blue-gray
        ring: "hsl(200, 70%, 40%)", // Pharmaceutical blue

        // Chart colors for medical data visualization
        "chart-1": "hsl(200, 70%, 40%)", // Pharmaceutical blue
        "chart-2": "hsl(150, 50%, 40%)", // Medical green
        "chart-3": "hsl(180, 70%, 45%)", // Teal
        "chart-4": "hsl(220, 70%, 50%)", // Royal blue
        "chart-5": "hsl(270, 50%, 60%)", // Soft purple
        "chart-6": "hsl(10, 90%, 60%)", // Coral
      },
      borderRadius: {
        DEFAULT: "0.5rem",
      },
      // fontFamily: {
      //   sans: ["Inter-Light"],
      //   sans: ["Inter-Regular"],
      //   medium: ["Inter-Medium"],
      //   semibold: ["Inter-SemiBold"],
      //   bold: ["Inter-Bold"],
      // },
      fontFamily: {
        sans: ["Montserrat-Light"],
        sans: ["Montserrat-Regular"],
        medium: ["Montserrat-Medium"],
        semibold: ["Montserrat-SemiBold"],
        bold: ["Montserrat-Bold"],
      },
    },
  },
  plugins: [],
};
