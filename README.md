# LeonBlog

个人作品展厅与工程博客，基于 Next.js 16（静态导出）+ React 19 + TypeScript + Motion + 本地打包 Geist 字体构建，无外部字体依赖、无第三方统计。

## 日常开发与上线流程

```bash
npm ci                                         # 首次拉取或依赖变更后安装
npm run dev                                    # 本地开发预览：http://127.0.0.1:4317
npm test                                       # 数据完整性与脱敏红线单测
npm run build                                  # 类型检查 + 静态导出（输出到 out/）
npm start                                      # 可选：本地静态预览 out/

git add -A && git commit -m "content: ..."     # 日常修改先本地提交保持工作区干净
git push origin main                           # 确认上线时推送，自动触发 CI/CD 部署
```

推送到 `main` 分支后，GitHub Actions（`.github/workflows/deploy.yml`）会自动完成：
1. 在 Node.js 24 环境执行 `npm ci`、`npm test`、`npm run build` 并校验 `out/index.html` 与 `out/404.html`。
2. 通过最小权限账号 `leonblog-deploy` 将 `out/` 同步至 `zfh-cloud:/srv/leonblog/site/releases/<timestamp>-<sha>`。
3. 原子切换软链 `/srv/leonblog/site/current`（由 `leonblog-web` Nginx 容器只读挂载 `/srv/leonblog/site` 直接生效，无需重启容器），保留最近 5 个版本。
4. 自动校验线上验收地址（Secret `DEPLOY_VERIFY_URL`）返回 `HTTP 200`。

## 内容与日常维护入口

| 维护场景 | 修改文件 | 说明 |
| --- | --- | --- |
| 站点标题、简介、作品清单、札记文章 | `src/lib/content.ts` | 新增札记直接追加到 `articles`，分类与上下篇自动派生 |
| 首页四大项目展开舞台数据 | `src/lib/projects.ts` | 春日口袋 / ClaudeVM / Research OS / EOS 展台与架构模块 |
| 作品/展台交互组件与页面 | `src/components/`、`src/app/` | 页面布局与专属交互舞台 |
| 视觉 Token 与全局样式 | `src/app/globals.css` | 调整视觉前先同步更新 `docs/design.md` |
| 图片与静态素材 | `public/` | 作品截图建议放 `public/showcase/<slug>/` |
| SEO 索引开关 | `src/app/layout.tsx` | 正式公开收录时再调整 `metadata.robots` |
| 自动化校验 | `src/lib/content.test.ts` | 校验 slug 唯一性、无 `demo` 标记及无敏感外链/IP 泄露 |

## GitHub Actions Secrets 配置

在仓库 `Settings → Secrets and variables → Actions` 配置以下 6 项（均不入库）：

- `DEPLOY_HOST`：生产服务器地址
- `DEPLOY_PORT`：SSH 端口（默认 `22`）
- `DEPLOY_USER`：最小权限部署用户（`leonblog-deploy`）
- `DEPLOY_SSH_KEY`：部署专用 Ed25519 私钥
- `DEPLOY_KNOWN_HOSTS`：目标主机 SSH 指纹（`ssh-keyscan` 输出）
- `DEPLOY_VERIFY_URL`：上线后自动验活的 HTTPS 地址（如 `https://blog.zshining.cn`，支持空格或逗号分隔多地址）

## 生产架构与 1 秒回滚

- **托管服务器**：`zfh-cloud`
  - 反向代理与 HTTPS：宿主机 Caddy 反代至 `127.0.0.1:4317`
  - 静态服务容器：`leonblog-web`（`nginx:alpine`，只读挂载 `/srv/leonblog/site` 与 `/etc/leonblog/nginx.conf`，支持自定义 `404.html` 及 `/_next/static/*` 不可变缓存）
  - 线上入口：`/srv/leonblog/site/current` → `releases/<release_id>`
- **手动触发重新部署**：在 GitHub 仓库 Actions 页面选择 `Deploy LeonBlog` → `Run workflow`。
- **紧急 1 秒回滚到上一版本**：
  ```bash
  ssh zfh-cloud 'ls -1dt /srv/leonblog/site/releases/*'
  # 选中目标版本 <RELEASE_ID> 后执行原子切换（无需重启容器）：
  ssh zfh-cloud 'sudo -u leonblog-deploy ln -sfn releases/<RELEASE_ID> /srv/leonblog/site/current.tmp && sudo -u leonblog-deploy mv -Tf /srv/leonblog/site/current.tmp /srv/leonblog/site/current'
  ```

## 绑定或切换自定义域名（如 `blog.zshining.cn`）

1. 在域名 DNS 控制台添加 `A` 记录：`blog` → `zfh-cloud` 公网 IP。
2. 确认域名在大陆/境外机房解析生效后，在 `zfh-cloud:/opt/spring-pocket/Caddyfile` 新增或切换站点块反代 `127.0.0.1:4317`，执行 Caddy 热重载自动签发 HTTPS 证书。
3. 在 GitHub Actions Secrets 中将 `DEPLOY_VERIFY_URL` 更新为新域名（如 `https://blog.zshining.cn`）。
