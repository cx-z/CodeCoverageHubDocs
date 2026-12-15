# CodeCoverageHubDocs

[English](README.md) | **简体中文**

[CodeCoverageHub](https://github.com/cx-z/CodeCoverageHub) 的独立公开文档网站，介绍 iOS / LLVM 与 Android / JaCoCo 运行时覆盖率平台。

网站：**https://cx-z.github.io/CodeCoverageHubDocs/zh/** · [English](https://cx-z.github.io/CodeCoverageHubDocs/)

使用 VitePress，提供双语指南、本地全文搜索、sitemap、canonical / 语言链接和 GitHub Actions 部署。仓库仅包含静态文档，不运行或连接覆盖率分析服务。

## 本地开发

使用 Node.js 24+ 和 pnpm 11.25.0（版本固定于 `package.json`），在仓库根目录运行：

```bash
pnpm install --frozen-lockfile
pnpm docs:dev
pnpm docs:build
pnpm docs:preview
```

项目站点 base 是 `/CodeCoverageHubDocs/`，使用 VitePress 打印的地址。产物在 `docs/.vitepress/dist`，不提交 Git。生产构建拒绝无法解析的内部 Markdown 链接。

## 自动部署

在 GitHub **Settings → Pages → Build and deployment** 选择 **GitHub Actions**，推送 `main` 或手动运行工作流。构建任务按锁文件安装、生成并上传网站，独立部署任务发布到 `github-pages` 环境。PR 只构建不部署。

不需要个人访问 Token 或自定义部署密钥。部署任务仅获得 Pages / OIDC 权限，仓库内容保持只读。若所有者配置了环境审批，首次运行可能等待批准。

使用自定义域名时，修改 `docs/.vitepress/config.mts` 的 `origin` 和 `base`，同步修改 `docs/public/llms.txt` 与文档绝对链接，并一起配置 Pages / DNS。子路径中的 `robots.txt` 无法控制域名根爬虫规则，因此未添加。

## 内容维护

- 英文位于 `docs/`，中文位于对应 `docs/zh/` 路由；双语正文与导航同步。
- 每页添加具体标题和描述，必要时更新 `docs/.vitepress/config.mts` 导航和精简 `llms.txt`。
- 网站维护架构、概念和接入顺序；精确命令、API 字段与兼容性链接组件权威文档，避免整份手册重复维护。
- 不提交运行配置、凭证、日志、设备 ID、采集数据或一次性验证记录。
- 搜索使用构建生成的本地索引，不接入外部搜索服务或分析统计。

AI 阅读路由与维护约束见 [AGENTS.md](AGENTS.md)。组件许可证仍由各组件仓库维护；本初始文档仓库不新增或改变许可授权。
