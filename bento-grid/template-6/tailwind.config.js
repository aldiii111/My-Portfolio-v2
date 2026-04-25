/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./main.js"],
  theme: {
    extend: {
      colors: {
        'bg': '#f5f2ed',
        'text': '#3c3c3c',
        'accent': '#d97757',
        'sage': '#94a684',
        'cream': '#ffffff',
        'border-custom': 'rgba(60, 60, 60, 0.08)',
      },
      fontFamily: {
        fraunces: ['Fraunces', 'serif'],
        inter: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
