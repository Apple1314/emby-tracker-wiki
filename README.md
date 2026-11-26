# Emby管家 Pro · 文档

Emby管家 Pro 的使用文档，基于 VitePress 构建，发布在 GitHub Pages。

- 线上地址：`https://<用户名>.github.io/<仓库名>/`
- 提问与反馈：[Telegram 群组](https://t.me/+FmehUCdz1Tc0NDVh)

## 本地开发

```bash
npm install
npm run dev      # 本地预览，改 md 热更新
npm run build    # 产出到 docs/.vitepress/dist
```

## 目录

```
docs/
├── index.md            首页
├── guide/              装 → 配 → 用：部署、首次登录、系统设置、备份
├── features/           13 个后台菜单逐项说明
├── config/             环境变量、数据引擎、代理、Telegram
├── faq.md              常见问题（按主题分组）
└── support.md          群组与联系方式
```

## 发布

推到 `main` 分支后，GitHub Actions（`.github/workflows/deploy.yml`）自动构建并发布到 Pages。

首次需要在仓库的 **Settings → Pages → Build and deployment → Source** 里选择 **GitHub Actions**。
