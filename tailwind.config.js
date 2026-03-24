/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx}','./components/**/*.{js,jsx}','./context/**/*.{js,jsx}','./data/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: { cream:'#fdfaf7', sand:'#efe2d6', cocoa:'#5a4034', terracotta:'#b97655', forest:'#556b5d' },
      boxShadow: { soft:'0 20px 60px rgba(90, 64, 52, 0.12)' },
    },
  },
  plugins: [],
};
