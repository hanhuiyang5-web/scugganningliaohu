/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // 在这里定义你的自定义颜色
      colors: {
        'brand-blue': '#829FBF',   // 灰蓝色 - 适合做主色 (导航条、标题)
        'brand-pink': '#FED0D3',   // 淡粉色 - 适合做点缀 (按钮、高亮)
        'brand-mauve': '#D7C3CE',  // 香芋紫 - 适合做辅助背景 (Footer、卡片)
        'brand-cream': '#F8EFE8',  // 奶油白 - 适合做网页大背景
        'classic-blue': '#003153',  // 普鲁士蓝 - 适合 Header/Footer
        'classic-gold': '#E3C79F',  // 复古金 - 适合文字点缀/次要背景
        'classic-red': '#85120F',   // 深红 - 适合 CTA 按钮
        'modern-bg': '#f3e8dc',     // 亚麻白 - 适合网页背景
        'modern-rose': '#a37070',   // 玫瑰色 - 适合主色/按钮
      }
    },
  },
  plugins: [],
}