/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0f172a",
        fintech: "#2563eb",
        mint: "#14b8a6"
      },
      boxShadow: {
        glow: "0 20px 80px rgba(37, 99, 235, 0.16)"
      }
    }
  },
  plugins: []
};

