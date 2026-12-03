/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Premium Dark (navy) — primary brand surfaces
        bg: '#0F1B2E',
        'bg-deep': '#0A1322',
        surface: '#14233B',
        'surface-2': '#1C3050',
        navy: '#0F1B2E',
        'navy-deep': '#0A1322',
        line: 'rgba(212, 175, 55, 0.18)',
        'line-dim': 'rgba(212, 175, 55, 0.08)',
        'line-bright': 'rgba(212, 175, 55, 0.35)',
        text: '#FFFFFF',
        muted: '#AEB8C9', // Soft Silver — secondary text on navy
        dim: '#8391A8', // Tertiary text on navy (≥4.5:1 on #0F1B2E)
        accent: '#D4AF37', // Signature Gold
        'accent-soft': 'rgba(212, 175, 55, 0.15)',
        teal: '#39C6C8', // AI-related content only

        // Premium Silver — light sections
        silver: '#E9EDF2',
        'silver-card': '#F6F8FA',
        ink: '#0F1B2E', // Navy text on silver
        'ink-muted': '#4A5870', // Secondary text on silver (6:1)
        'gold-ink': '#B8922C', // Gold for large headings on light sections
        'gold-label': '#7A5E0B', // Gold for small text on light sections (5.2:1 on silver)
        'line-ink': 'rgba(15, 27, 46, 0.12)',
      },
      fontFamily: {
        display: ['Anton', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        script: ['Caveat', 'cursive'],
        arabic: ['Cairo', 'sans-serif'],
      },
      keyframes: {
        'pulse-subtle': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.25' },
        },
      },
      animation: {
        'pulse-subtle': 'pulse-subtle 1.6s ease-in-out infinite',
      }
    },
  },
  plugins: [],
}
