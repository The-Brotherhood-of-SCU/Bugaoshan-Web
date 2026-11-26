# 不高山上 · 官网落地页

> 为开源项目 [Bugaoshan](https://github.com/The-Brotherhood-of-SCU/Bugaoshan) 打造的 Vue 单页长滚动官网。

## 技术栈

- [Vue](https://vuejs.org/) 3.5 + [Vite](https://vite.dev/) 6 + TypeScript 5.6
- [Tailwind CSS](https://tailwindcss.com/) v4（CSS-first 配置）

## 本地开发

```bash
pnpm install
pnpm dev     # http://localhost:5173/
pnpm build   # 产物输出到 dist/
pnpm preview # http://localhost:4173/
```

## 部署

推送至 `main` 分支后，[GitHub Actions](.github/workflows/deploy.yml) 会自动构建并部署到 GitHub Pages：

```text
https://bugaoshan.scubro.dev/
```

仓库的 GitHub Pages 项目地址会 301 跳转到该自定义域名。部署前需要在仓库 **Settings → Pages → Source** 中选择 “GitHub Actions”，并配置好自定义域名。

## 免责声明

本应用为非官方第三方应用，与四川大学不存在隶属、授权或认可关系。

This is an unofficial third-party application and is not affiliated with or endorsed by Sichuan University.
