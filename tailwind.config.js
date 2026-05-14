/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#3b82f6',   // 与 Element Plus 默认 primary 一致
      },
    },
  },
  plugins: [],
  corePlugins: {
    preflight: false,          // 关键：禁用 base 重置，避免与 Element Plus 冲突
  },
}
