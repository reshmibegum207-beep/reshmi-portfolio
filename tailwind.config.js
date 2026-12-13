/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        charcoal: {
          950: '#111317',
          900: '#16191f',
          850: '#1b1e23',
          800: '#232730',
          700: '#323842',
        },
        cream: {
          50: '#f5f1e6',
          100: '#ebe5d5',
          200: '#d7d0be',
          300: '#b8b19f',
          400: '#918b7c',
          glow: '#fef3c7',
        },
        sage: {
          200: '#c7d8c2',
          300: '#a3b899',
          400: '#8fa98b',
          500: '#84a98c',
          600: '#64856c',
          900: '#1c2b22',
        },
        cyber: {
          mint: '#6ee7b7',
          green: '#4ade80',
          teal: '#2dd4bf',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'system-ui', 'sans-serif'],
        serif: ['Instrument Serif', 'Georgia', 'serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        'sage-glow':
          '0 0 28px rgba(110, 231, 183, 0.28), inset 0 0 18px rgba(143, 169, 139, 0.14)',
        'neon-intense':
          '0 0 36px rgba(110, 231, 183, 0.42), 0 0 14px rgba(254, 243, 199, 0.18), inset 0 0 20px rgba(110, 231, 183, 0.16)',
        'cyber-card':
          '0 18px 46px -18px rgba(0, 0, 0, 0.85), inset 0 1px 0 0 rgba(245, 241, 230, 0.08)',
      },
      keyframes: {
        sparkleFloat: {
          '0%': { transform: 'translate3d(0, 12px, 0) scale(0.7)', opacity: '0' },
          '20%': { opacity: '0.85' },
          '80%': { opacity: '0.75' },
          '100%': { transform: 'translate3d(0, -64px, 0) scale(1.1)', opacity: '0' },
        },
        twinkle: {
          '0%, 100%': { opacity: '0.25', transform: 'scale(0.8)' },
          '50%': { opacity: '1', transform: 'scale(1.25)' },
        },
        scanBeam: {
          '0%': { transform: 'translateY(-100%)', opacity: '0' },
          '15%': { opacity: '0.7' },
          '85%': { opacity: '0.7' },
          '100%': { transform: 'translateY(420%)', opacity: '0' },
        },
        waveBar: {
          '0%, 100%': { transform: 'scaleY(0.35)' },
          '50%': { transform: 'scaleY(1)' },
        },
      },
      animation: {
        'pulse-slow': 'pulse 5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'sparkle-float': 'sparkleFloat 7s ease-in-out infinite',
        twinkle: 'twinkle 3.2s ease-in-out infinite',
        'scan-beam': 'scanBeam 4.8s linear infinite',
        'wave-bar': 'waveBar 1.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
