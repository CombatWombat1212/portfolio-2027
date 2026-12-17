import { containers } from 'tailwind-containers'

/** @type {import('tailwindcss').Config} */
const config = {
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1rem',
        sm: '1rem',
        md: '2rem',
        lg: '2rem',
        xl: '2rem',
        '2xl': '2rem',
      },
    },
    extend: {
      typography: {
        DEFAULT: {
          css: [
            {
              '--tw-prose-body': 'var(--text)',
              '--tw-prose-headings': 'var(--text)',
              h1: {
                fontWeight: 'normal',
                marginBottom: '0.25em',
              },
            },
          ],
        },
        base: {
          css: [
            {
              h1: {
                fontSize: '2.5rem',
              },
              h2: {
                fontSize: '1.25rem',
                fontWeight: 600,
              },
            },
          ],
        },
        md: {
          css: [
            {
              h1: {
                fontSize: '3.5rem',
              },
              h2: {
                fontSize: '1.5rem',
              },
            },
          ],
        },
      },
    },
  },

  plugins: [
    containers({
      containers: {
        default: {
          center: true,
          padding: { DEFAULT: '1rem', md: '2rem' },
          maxWidth: {
            // sm: '40rem',
            // md: '48rem',
            // lg: '64rem',
            // xl: '80rem',
            '2xl': '104rem',
          },
        },
      },
    }),
  ],
}

export default config
