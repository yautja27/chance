/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Times New Roman"', 'Times', 'Georgia', 'serif'],
      },
      colors: {
        obsidian: {
          950: '#050506',
          900: '#0a0a0d',
          800: '#111116',
          700: '#18181f',
          600: '#22222c',
          500: '#2e2e3a',
        },
        gold: {
          400: '#d4a843',
          300: '#e8c46a',
          200: '#f0d48a',
          100: '#f7e9bb',
        },
        crimson: '#b91c1c',
      },
      backgroundImage: {
        'gloss-radial': 'radial-gradient(ellipse at 30% 20%, rgba(212,168,67,0.06) 0%, transparent 60%), radial-gradient(ellipse at 70% 80%, rgba(255,255,255,0.03) 0%, transparent 50%)',
        'card-gloss': 'linear-gradient(135deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.01) 50%, transparent 100%)',
        'shine-sweep': 'linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.06) 50%, transparent 60%)',
      },
      animation: {
        'shine': 'shine 3s ease-in-out infinite',
        'float-up': 'floatUp 0.5s ease forwards',
        'fade-in': 'fadeIn 0.4s ease forwards',
        'slide-up': 'slideUp 0.45s cubic-bezier(0.16,1,0.3,1) forwards',
        'pulse-gold': 'pulseGold 2s ease-in-out infinite',
        'scroll-glow': 'scrollGlow 0.3s ease',
      },
      keyframes: {
        shine: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        floatUp: {
          from: { opacity: 0, transform: 'translateY(20px)' },
          to: { opacity: 1, transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: 0 },
          to: { opacity: 1 },
        },
        slideUp: {
          from: { opacity: 0, transform: 'translateY(30px)' },
          to: { opacity: 1, transform: 'translateY(0)' },
        },
        pulseGold: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(212,168,67,0)' },
          '50%': { boxShadow: '0 0 20px 4px rgba(212,168,67,0.2)' },
        },
        scrollGlow: {
          from: { opacity: 0.6 },
          to: { opacity: 1 },
        },
      },
      boxShadow: {
        'gloss': '0 1px 0 rgba(255,255,255,0.07) inset, 0 -1px 0 rgba(0,0,0,0.4) inset',
        'card': '0 4px 24px rgba(0,0,0,0.6), 0 1px 0 rgba(255,255,255,0.05) inset',
        'card-hover': '0 8px 40px rgba(0,0,0,0.8), 0 0 0 1px rgba(212,168,67,0.2), 0 1px 0 rgba(255,255,255,0.08) inset',
        'modal': '0 24px 80px rgba(0,0,0,0.9), 0 0 0 1px rgba(255,255,255,0.06)',
        'btn-gold': '0 2px 12px rgba(212,168,67,0.3), 0 1px 0 rgba(255,255,255,0.15) inset',
      },
    },
  },
  plugins: [],
}
