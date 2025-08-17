/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'media', // 
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {}
  },
  plugins: [require('daisyui')],
  daisyui: {
    themes: ['light', 'dark'], // 👈 asegúrate de tener ambos
  }
};
