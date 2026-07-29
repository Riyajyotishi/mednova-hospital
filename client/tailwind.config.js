/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0055C9',
          50: '#F0F6FF',
          100: '#E0EDFF',
          500: '#0055C9',
          600: '#0047A8',
          700: '#003A8A',
        },
        secondary: {
          DEFAULT: '#00C2A8',
          50: '#E6FAF7',
          100: '#CCF5EF',
          500: '#00C2A8',
          600: '#00A38D',
        },
        dark: {
          DEFAULT: '#0F172A',
          card: '#1E293B',
          muted: '#64748B',
        },
        lightBg: '#F8FAFC',
      },
      fontFamily: {
        sora: ['Sora', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(0, 85, 201, 0.08)',
        'glass-hover': '0 20px 40px 0 rgba(0, 85, 201, 0.15)',
        'card-soft': '0 10px 30px -5px rgba(15, 23, 42, 0.05)',
        'glow-primary': '0 0 25px rgba(0, 85, 201, 0.35)',
        'glow-teal': '0 0 25px rgba(0, 194, 168, 0.35)',
      },
      borderRadius: {
        '2xl': '1.25rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        'pulse-subtle': 'pulseSubtle 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.85' },
        }
      }
    },
  },
  plugins: [],
};
