/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#141414',
        paper: '#FFFFFF',
        bone: '#F3F2EC',
        smoke: '#D6D6D6',
        ash: '#7C7C7B',
        green: {
          400: '#00A867',
          500: '#008150',
          600: '#006B42',
          900: '#000D08',
        },
      },
      fontFamily: {
        sans: ['"Hanken Grotesk"', 'system-ui', 'sans-serif'],
        display: ['"Hanken Grotesk"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        hard: '0 30px 60px -30px rgba(0, 0, 0, 0.45)',
        'hard-green': '0 24px 60px -28px rgba(0, 129, 80, 0.28)',
        'hard-white': '0 20px 50px -24px rgba(255, 255, 255, 0.10)',
        'hard-sm': '0 10px 28px -14px rgba(0, 0, 0, 0.35)',
        'hard-green-sm': '0 10px 28px -14px rgba(0, 129, 80, 0.25)',
        soft: '0 24px 60px -28px rgba(0, 0, 0, 0.35)',
      },
      letterSpacing: {
        tightest: '-0.04em',
      },
      animation: {
        marquee: 'marquee 32s linear infinite',
        'marquee-slow': 'marquee 55s linear infinite',
        blink: 'blink 1.4s steps(1) infinite',
        'spin-slow': 'spin 26s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.15' },
        },
      },
    },
  },
  plugins: [],
}
