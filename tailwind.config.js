/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        syne: ['Syne', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        grotesk: ['"Space Grotesk"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        dm: ['"DM Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          bg: '#000000',
          vulcan: '#0D0A14',
          surface: '#0B0814',
          text: '#D8D5E3',
          orange: '#FF8A1F',
          coral: '#FF6E43',
          pink: '#FF4FA0',
          purple: '#A15CFF',
        },
      },
      boxShadow: {
        'glow-orange': '0 0 120px rgba(255, 126, 58, 0.55)',
        'glow-purple': '0 0 120px rgba(161, 92, 255, 0.55)',
      },
    },
  },
  plugins: [],
}

