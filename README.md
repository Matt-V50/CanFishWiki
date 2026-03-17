# CanFishWiki

WebGL-first 鱼类习性演示项目（Next.js + Three.js/R3F）。

## Local

```bash
cd apps/web
npm install
npm run dev -- -H 0.0.0.0 -p 3000
```

## GitHub Pages

本仓库已内置 `.github/workflows/deploy-pages.yml`：
- push 到 `main/master` 自动构建 `apps/web/out`
- 自动部署到 GitHub Pages

> 首次需要在 GitHub 仓库 Settings → Pages 选择 `GitHub Actions` 作为 Source。
