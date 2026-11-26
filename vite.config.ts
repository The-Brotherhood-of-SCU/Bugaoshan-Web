import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

// 站点部署在自定义域名根路径（bugaoshan.scubro.dev），base 保持 '/'；
// 若改为 GitHub Pages 项目页（/Bugaoshan-Web/），需同步改回子路径，否则资源 404。
export default defineConfig({
  base: '/',
  plugins: [vue(), tailwindcss()],
})
