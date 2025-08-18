/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html','./src/**/*.{js,jsx,ts,tsx}'],
  theme: { extend: { boxShadow: { 'soft': '0 10px 20px rgba(0,0,0,0.06), 0 6px 6px rgba(0,0,0,0.08)' } } },
  plugins: [],
}
