/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        cosmic: {
          50: '#f5f3ff',
          100: '#ede9fe',
          200: '#ddd6fe',
          300: '#c4b5fd',
          400: '#a78bfa',
          500: '#8b5cf6',
          600: '#7c3aed',
          700: '#6d28d9',
          800: '#5b21b6',
          900: '#4c1d95',
          950: '#2e1065',
        },
        midnight: {
          50: '#f0f4ff',
          100: '#e0e7ff',
          900: '#1e1b4b',
          950: '#0f0a2e',
        },
        gold: {
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
        },
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'cosmic-gradient': 'linear-gradient(135deg, #0f0a2e 0%, #2e1065 50%, #4c1d95 100%)',
        'star-gradient': 'radial-gradient(ellipse at top, #4c1d95, transparent), radial-gradient(ellipse at bottom, #2e1065, transparent)',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}