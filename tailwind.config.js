/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        forest:  { DEFAULT: '#1B3A2D', dark: '#0F1E17', light: '#2E6B4F' },
        gold:    { DEFAULT: '#C9922A', dim: '#E8C97A', pale: '#FDF3DC' },
        parch:   { DEFAULT: '#F5F0E8', dark: '#E8E0D0' },
        ink:     '#1A1A2E',
        muted:   '#7A8C82',
      },
      fontFamily: {
        arabic: ['Amiri', 'serif'],
        sans:   ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
