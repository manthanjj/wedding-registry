/** @type {import('tailwindcss').Config} */
export default {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F7F3EE',
        sand: '#E8DDD0',
        blush: '#D4A5A0',
        charcoal: '#2C2C2C',
        gold: '#B8965A',
        forest: '#4A5C4A',
        muted: '#8C7B6E',
        'warm-white': '#FDFAF7',
      },
      fontFamily: {
        display: ['var(--font-cormorant)', 'Georgia', 'serif'],
        body: ['var(--font-dm-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-dm-mono)', 'monospace'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'petal': 'petalDrift 10s linear infinite',
        'fade-up': 'fadeUp 0.6s ease forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        petalDrift: {
          '0%': { transform: 'translateY(-5vh) translateX(0px) rotate(0deg)', opacity: '0' },
          '5%': { opacity: '0.7' },
          '95%': { opacity: '0.3' },
          '100%': { transform: 'translateY(105vh) translateX(60px) rotate(720deg)', opacity: '0' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
