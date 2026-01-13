import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // 纸张色系
        paper: {
          DEFAULT: '#FAF7F2',
          warm: '#F5F0E6',
          deep: '#EDE6DA',
        },
        cream: '#FFF8F0',

        // 墨色层次
        ink: {
          DEFAULT: '#2D2A26',
          soft: '#4A4642',
          light: '#6B6560',
          muted: '#9A938A',
          faint: '#C4BDB4',
        },

        // 强调色
        amber: {
          DEFAULT: '#B8860B',
          light: '#D4A84B',
          dark: '#8B6914',
        },
        sienna: '#A0522D',
        burgundy: '#722F37',

        // 辅助色
        sage: '#7D8471',
        slate: '#708090',
      },
      fontFamily: {
        display: [
          'Noto Serif SC',
          'Songti SC',
          'STSong',
          'Georgia',
          'serif',
        ],
        body: [
          'LXGW WenKai',
          'Noto Serif SC',
          'Georgia',
          'serif',
        ],
        editorial: [
          'Playfair Display',
          'Georgia',
          'serif',
        ],
        elegant: [
          'Cormorant Garamond',
          'Georgia',
          'serif',
        ],
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1.5' }],
        'sm': ['0.875rem', { lineHeight: '1.6' }],
        'base': ['1rem', { lineHeight: '1.8' }],
        'lg': ['1.125rem', { lineHeight: '1.75' }],
        'xl': ['1.25rem', { lineHeight: '1.7' }],
        '2xl': ['1.5rem', { lineHeight: '1.5' }],
        '3xl': ['1.875rem', { lineHeight: '1.4' }],
        '4xl': ['2.25rem', { lineHeight: '1.3' }],
        '5xl': ['3rem', { lineHeight: '1.2' }],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '26': '6.5rem',
        '30': '7.5rem',
      },
      borderRadius: {
        'sm': '3px',
        'DEFAULT': '4px',
        'md': '6px',
        'lg': '8px',
      },
      boxShadow: {
        'soft': '0 2px 8px rgba(45, 42, 38, 0.06)',
        'medium': '0 4px 16px rgba(45, 42, 38, 0.08)',
        'elevated': '0 8px 32px rgba(45, 42, 38, 0.12)',
        'float': '0 12px 48px rgba(45, 42, 38, 0.15)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'fade-in-up': 'fadeInUp 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'fade-in-left': 'fadeInLeft 0.5s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'slide-down': 'slideDown 0.4s ease-out forwards',
        'gentle-pulse': 'gentlePulse 2.5s ease-in-out infinite',
        'expand-line': 'expandLine 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'shimmer': 'shimmer 1.8s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        fadeInUp: {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInLeft: {
          from: { opacity: '0', transform: 'translateX(-12px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
        slideDown: {
          from: { opacity: '0', transform: 'translateY(-8px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        gentlePulse: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.6' },
        },
        expandLine: {
          from: { transform: 'scaleX(0)' },
          to: { transform: 'scaleX(1)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      letterSpacing: {
        'tight': '-0.01em',
        'normal': '0.02em',
        'wide': '0.05em',
        'wider': '0.1em',
      },
    },
  },
  plugins: [],
}

export default config
