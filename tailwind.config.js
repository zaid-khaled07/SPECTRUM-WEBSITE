/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#F9F9F7',
        black: '#0A0A0A',
        maroon: '#3A1414',
        red: {
          DEFAULT: '#B82828',
          dark: '#8A2418',
        },
        cream: '#F9F9F7',
        ivory: '#F9F9F7',
        linen: '#F9F9F7',
        sand: '#3A1414',
        dune: '#3A1414',
        caramel: {
          DEFAULT: '#B82828',
          light: '#B82828',
          dark: '#8A2418',
        },
        copper: '#B82828',
        bark: '#3A1414',
        espresso: '#0A0A0A',
        ink: '#0A0A0A',
      },
      fontFamily: {
        sans: ['"Space Grotesk"', 'Arial', 'sans-serif'],
        display: ['"Space Grotesk"', 'Arial', 'sans-serif'],
        latin: ['"Space Grotesk"', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        warm: '0 34px 90px -42px rgba(184, 40, 40, 0.55)',
        card: '0 22px 60px -38px rgba(10, 10, 10, 0.55)',
        inset: 'inset 0 1px 0 rgba(249, 249, 247, 0.08)',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.75rem',
      },
      keyframes: {
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(50%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        'spin-slow': {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: 0.45 },
          '50%': { opacity: 0.9 },
        },
      },
      animation: {
        marquee: 'marquee 36s linear infinite',
        float: 'float 7s ease-in-out infinite',
        'float-slow': 'float 10s ease-in-out infinite',
        'spin-slow': 'spin-slow 40s linear infinite',
        shimmer: 'shimmer 8s linear infinite',
        'pulse-soft': 'pulse-soft 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
