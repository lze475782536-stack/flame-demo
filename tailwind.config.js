/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        heading: ['Panchang', 'Orbitron', 'sans-serif'],
        sans: ['Space Grotesk', 'sans-serif'],
        accent: ['Rajdhani', 'sans-serif'],
        redhat: ['Red Hat Display', 'sans-serif'],
      },
      colors: {
        brand: {
          orange: '#FF8A00',
          glow: '#DF6600',
          darkBg: '#09090A',
          border: '#1C1C1E',
        },
      },
    },
  },
  plugins: [],
};
