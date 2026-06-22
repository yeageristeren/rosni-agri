/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'cyan-blue': 'var(--color-cyan-blue)',
        'leaf-green': 'var(--color-leaf-green)',
        'deep-forest-green': 'var(--color-deep-forest-green)',
        'pure-white': 'var(--color-pure-white)',
        'near-black': 'var(--color-near-black)',
        'muted-gray': 'var(--color-muted-gray)',
        'light-gray': 'var(--color-light-gray)',
        'sky-tint': 'var(--color-sky-tint)',
        
        // shadcn/ui layout mappings
        border: 'var(--color-light-gray)',
        input: 'var(--color-light-gray)',
        ring: 'var(--color-cyan-blue)',
        background: 'var(--color-pure-white)',
        foreground: 'var(--color-near-black)',
        primary: {
          DEFAULT: 'var(--color-cyan-blue)',
          foreground: 'var(--color-pure-white)',
        },
        secondary: {
          DEFAULT: 'var(--color-leaf-green)',
          foreground: 'var(--color-pure-white)',
        },
        destructive: {
          DEFAULT: '#ef4444',
          foreground: '#f8fafc',
        },
        muted: {
          DEFAULT: 'var(--color-light-gray)',
          foreground: 'var(--color-muted-gray)',
        },
        accent: {
          DEFAULT: 'var(--color-sky-tint)',
          foreground: 'var(--color-deep-forest-green)',
        },
        card: {
          DEFAULT: 'var(--color-pure-white)',
          foreground: 'var(--color-near-black)',
        },
      },
      spacing: {
        'space-1': 'var(--spacing-space-1)',
        'space-2': 'var(--spacing-space-2)',
        'space-3': 'var(--spacing-space-3)',
        'space-4': 'var(--spacing-space-4)',
        'space-5': 'var(--spacing-space-5)',
        'space-6': 'var(--spacing-space-6)',
        'space-7': 'var(--spacing-space-7)',
        'space-8': 'var(--spacing-space-8)',
        'space-9': 'var(--spacing-space-9)',
        'space-10': 'var(--spacing-space-10)',
        'space-11': 'var(--spacing-space-11)',
        'space-12': 'var(--spacing-space-12)',
        'space-13': 'var(--spacing-space-13)',
        'space-14': 'var(--spacing-space-14)',
        'space-15': 'var(--spacing-space-15)',
        'space-16': 'var(--spacing-space-16)',
      },
      borderRadius: {
        'sm': 'var(--radius-radius-sm)',
        'md': 'var(--radius-radius-md)',
        'card': 'var(--radius-radius-card)',
        'lg': 'var(--radius-radius-lg)',
        'pill': 'var(--radius-radius-pill)',
        'full': 'var(--radius-radius-full)',
      },
      fontFamily: {
        roboto: ['var(--font-roboto)'],
      },
      boxShadow: {
        'card': '0px 0px 20px 0px rgba(0, 0, 0, 0.06)',
        'card-hover': '0px 6px 20.8px 0px rgba(0, 0, 0, 0.08)',
        'subtle': '0px 1px 2px 0px rgba(0, 0, 0, 0.05)',
        'overlay': '0px 0px 15px 0px rgba(0, 0, 0, 0.15)',
        'lifted': '0px 5px 15px 0px rgba(0, 0, 0, 0.15)',
      },
      fontSize: {
        'display-xl': ['60px', { lineHeight: '60px', fontWeight: '600' }],
        'display-l': ['54px', { lineHeight: '67.5px', fontWeight: '700' }],
        'display-m': ['54px', { lineHeight: '67.5px', fontWeight: '500' }],
        'heading-1': ['40px', { lineHeight: '50px', fontWeight: '600' }],
        'heading-2': ['36px', { lineHeight: '48.6px', fontWeight: '500' }],
        'heading-3': ['20px', { lineHeight: '27px', fontWeight: '500' }],
        'body-large': ['18px', { lineHeight: '24.3px', fontWeight: '400' }],
        'body': ['16px', { lineHeight: '24px', fontWeight: '400' }],
        'body-small': ['15px', { lineHeight: '15px', fontWeight: '400' }],
        'caption': ['13.6px', { lineHeight: '17px', fontWeight: '400' }],
      },
    },
  },
  plugins: [],
}
