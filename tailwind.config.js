/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'matrix-green': '#00ff41',
        'matrix-teal': '#00ffaa',
        'matrix-lime': '#39ff14',
        'matrix-bg-primary': '#001a0f',
        'matrix-bg-secondary': '#002618',
        'matrix-card': '#001410',
        'matrix-dark': '#000a07',
        'matrix-text': {
          'primary': '#e6fff0',
          'secondary': '#b8f5d1',
          'muted': '#8cd9b3',
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'matrix-gradient': 'linear-gradient(135deg, #001a0f 0%, #002618 100%)',
        'matrix-glow': 'linear-gradient(90deg, #00ff41 0%, #00ffaa 50%, #39ff14 100%)',
      },
      container: {
        center: true,
        padding: {
          DEFAULT: "1rem",
          sm: "2rem",
          lg: "3rem",
          xl: "4rem",
          "2xl": "4rem",
          "3xl": "5rem",
        },
      },
      screens: {
        "4k": "1980px",
      },
      boxShadow: {
        'matrix': '0 0 20px rgba(0, 255, 65, 0.3)',
        'matrix-lg': '0 0 40px rgba(0, 255, 65, 0.5)',
        'teal-glow': '0 0 20px rgba(0, 255, 170, 0.3)',
      },
    },
  },
  plugins: [],
}
