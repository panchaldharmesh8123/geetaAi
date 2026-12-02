/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        vedic: {
          bg: '#FDFBF7',
          ivory: '#F9F6EE',
          surface: '#FFFFFF',
          card: '#FCFAF5',
          gold: '#D97706',
          'gold-light': '#FDE68A',
          'gold-dark': '#B45309',
          saffron: '#EA580C',
          'saffron-light': '#FFEDD5',
          navy: '#1E293B',
          'navy-light': '#334155',
          muted: '#64748B',
          peacock: '#0D9488',
          'peacock-light': '#CCFBF1',
          crimson: '#BE123C'
        }
      },
      fontFamily: {
        sans: ['Roboto', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['Cinzel', 'Playfair Display', 'serif'],
        sanskrit: ['Rozha One', 'Yatra One', 'Tiro Devanagari Sanskrit', 'serif']
      },
      boxShadow: {
        'divine': '0 10px 30px -5px rgba(217, 119, 6, 0.15)',
        'divine-lg': '0 20px 40px -10px rgba(217, 119, 6, 0.25)',
        'glow': '0 0 20px rgba(217, 119, 6, 0.35)'
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-subtle': 'pulse-subtle 4s ease-in-out infinite',
        'spin-slow': 'spin 24s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        'pulse-subtle': {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.85', transform: 'scale(1.02)' },
        }
      }
    },
  },
  plugins: [],
}
