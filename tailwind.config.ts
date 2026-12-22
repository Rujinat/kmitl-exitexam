import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        kmitl: {
          orange: "#F26522",
          dark: "#D85315",
          light: "#FFF3EC",
          cream: "#FFFBF7",
        },
        duo: {
          green: "#58CC02",
          greenDark: "#46A302",
          blue: "#1CB0F6",
          blueDark: "#148EC8",
          yellow: "#FFC800",
          yellowDark: "#D9A800",
          red: "#FF4B4B",
          redDark: "#D93636",
          purple: "#CE82FF",
          purpleDark: "#A855F7",
        },
      },
      boxShadow: {
        "3d-orange": "0 4px 0 0 #C4470E",
        "3d-green": "0 4px 0 0 #46A302",
        "3d-blue": "0 4px 0 0 #148EC8",
        "3d-red": "0 4px 0 0 #D93636",
        "3d-gray": "0 4px 0 0 #E5E7EB",
      },
    },
  },
  plugins: [],
};

export default config;
