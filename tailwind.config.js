/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,ts}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Clash Display'", "sans-serif"],
        body: ["'Cabinet Grotesk'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      colors: {
        void: "#050508",
        ink: "#0d0d14",
        surface: "#12121e",
        panel: "#1a1a2e",
        accent: "#6c63ff",
        neon: "#00f5d4",
        amber: "#ffb703",
        muted: "#4a4a6a",
        ghost: "#8888aa",
        light: "#e8e8f0",
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "pulse-slow": "pulse 4s ease-in-out infinite",
        "spin-slow": "spin 20s linear infinite",
        "slide-up": "slideUp 0.6s ease-out forwards",
        "fade-in": "fadeIn 0.8s ease-out forwards",
        "glow": "glow 2s ease-in-out infinite alternate",
        "typing": "typing 3s steps(30) infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        glow: {
          "0%": { boxShadow: "0 0 20px rgba(108, 99, 255, 0.3)" },
          "100%": { boxShadow: "0 0 40px rgba(108, 99, 255, 0.8)" },
        },
      },
      backgroundImage: {
        "grid-pattern": "linear-gradient(rgba(108,99,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(108,99,255,0.05) 1px, transparent 1px)",
        "hero-gradient": "radial-gradient(ellipse at 20% 50%, rgba(108, 99, 255, 0.15) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(0, 245, 212, 0.1) 0%, transparent 60%)",
      },
    },
  },
  plugins: [],
};
