/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Warm editorial neutral — storefront backgrounds, quiet surfaces.
        brand: {
          50: '#faf8f4',
          100: '#f1ece2',
          200: '#e2d8c5',
          300: '#c7b89c',
          400: '#a78f69',
          500: '#816a48',
          600: '#635235',
          700: '#463a27',
          800: '#2b241a',
          900: '#181410',
        },
        // Near-neutral ink — dashboard text / borders / high-contrast UI.
        ink: {
          50: '#f7f7f8',
          100: '#eeeef0',
          200: '#dadade',
          300: '#b6b6bd',
          400: '#86868f',
          500: '#5f5f68',
          600: '#44444b',
          700: '#2f2f35',
          800: '#1e1e22',
          900: '#0c0c0f',
        },
        // A single restrained accent — used sparingly for emphasis.
        accent: {
          50: '#fbf4e8',
          100: '#f2e2c1',
          400: '#c28d4c',
          500: '#a6703a',
          600: '#855729',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
        display: ['"Playfair Display"', 'ui-serif', 'Georgia'],
      },
      fontSize: {
        // Editorial display sizes.
        '6xl': ['3.75rem', { lineHeight: '1.05', letterSpacing: '-0.025em' }],
        '7xl': ['4.75rem', { lineHeight: '1.02', letterSpacing: '-0.03em' }],
      },
      letterSpacing: {
        tightest: '-0.04em',
        widest: '0.2em',
      },
      boxShadow: {
        soft: '0 1px 2px rgba(12, 12, 15, 0.04), 0 4px 16px rgba(12, 12, 15, 0.05)',
        elevated: '0 4px 10px rgba(12, 12, 15, 0.04), 0 16px 40px rgba(12, 12, 15, 0.08)',
        ring: '0 0 0 1px rgba(12, 12, 15, 0.06)',
      },
      borderRadius: {
        xl: '0.875rem',
        '2xl': '1.25rem',
      },
      transitionTimingFunction: {
        'out-soft': 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
