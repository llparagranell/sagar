/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0f0f11',
        bone: '#F7F3EA',
        accent: {
          DEFAULT: '#F97316',
          600: '#EA580C',
        },
      },
      boxShadow: {
        soft: '0 14px 40px rgba(15, 23, 42, 0.10)',
        card: '0 18px 55px rgba(15, 23, 42, 0.12)',
      },
      borderRadius: {
        '2xl': '1.25rem',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
        heading: ['"Playfair Display"', 'ui-serif', 'Georgia'],
      },
    },
  },
  plugins: [],
}
