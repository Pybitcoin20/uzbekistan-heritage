/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        silk: "#D4AF37",
        azure: "#0047AB",
        mist: "#F2F2F2",
        night: "#0b1120"
      }
    }
  },
  plugins: []
};
