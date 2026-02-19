module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        wine: {
          50: '#f5eff2',
          500: '#722c46',
          600: '#8b3a52',
          700: '#5a1f35',
          900: '#3d1426'
        },
        accent: {
          50: '#fef7f0',
          500: '#d4a574',
        }
      }
    }
  },
  plugins: [],
}
