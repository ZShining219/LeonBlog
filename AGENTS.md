<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# LeonBlog 开发与发布规范

本文件为本仓库的常驻工作约束，所有参与开发、内容维护或样式迭代的 Agent（Claude Code、Codex、Antigravity 等）均须遵循。

## 1. 仓库与上线架构

- **唯一事实源**：GitHub 仓库 `https://github.com/ZShining219/LeonBlog.git`（主分支 `main`）。
- **自动部署链路**：推送到 `origin/main` 会自动触发 `.github/workflows/deploy.yml`：
  1. 在 GitHub Actions（Node.js 24）中执行 `npm ci`、`npm test` 与 `npm run build`（静态导出至 `out/`，校验 `out/index.html` 与 `out/404.html`）。
  2. 通过最小权限账号 `leonblog-deploy` 将 `out/` 上传至 `zfh-cloud:/srv/leonblog/site/releases/<timestamp>-<sha>`。
  3. 原子切换软链 `/srv/leonblog/site/current`（由 `leonblog-web` Nginx 容器只读挂载 `/srv/leonblog/site` 直接生效，无需重启容器），保留最近 5 个版本。
  4. 自动验活 `DEPLOY_VERIFY_URL`（返回 `HTTP 200`）。
- **禁止绕过 CI**：不得手工 `rsync`/`scp` 覆盖线上 `/srv/leonblog/site`，也不得用 `root` 临时替换容器挂载目录。

## 2. 设计与内容红线

- **视觉与交互唯一依据**：动手前先读 `docs/design.md`（当前 v5 交互式产品展厅与工程简历）与 `CLAUDE.md`。改设计先更新规范再改代码；不要自行破坏既有 token、字体、动效或四项目异构视觉基因。
- **真实性与脱敏红线**：本仓库为公开项目，严禁在源码、文档或提交记录中写入服务器 IP、私钥、令牌、内部课题号、AppID 或未经用户提供的经历/指标/外链；全部部署主机与验证地址仅通过 GitHub Actions Secrets 注入。
- **运行环境注意**：本机 macOS 下直接运行 `npm test` / `npm run build` 即可；如在 Linux VM 内通过 9P 共享目录开发，不要在 9P 盘上执行 `npm ci` 或删除已 bind mount 的 `node_modules`。

## 3. 每次修改后的主动 Git 管理（默认必做）

每次完成代码、文章、作品数据、样式或资源修改后，主动按以下顺序收口：

1. 运行 `npm test` 与 `npm run build`，确认单元测试、TypeScript 校验与静态导出零报错。
2. 检查 `git status` 与 `git diff`，确认无无关文件、调试残留或敏感信息泄露。
3. 主动在本机 `main` 分支完成语义清晰的 `git commit`（遵循 `feat:` / `fix:` / `content:` / `style:` / `chore:` / `docs:` 等前缀），保持工作区干净。
4. **未获部署授权前不执行 `git push`**——因为 `git push origin main` 会直接触发线上博客自动发布。

## 4. 明确部署意图后的主动推送与验收

当用户表达「允许部署」「部署吧」「发布」「上线」「推上去」等明确部署意图时，主动执行完整上线闭环：

1. 确认所有待发布改动已通过 `npm test` 与 `npm run build` 并已提交到本地 `main`（如有未提交改动先完成 commit）。
2. 执行 `git push origin main` 触发 GitHub Actions 自动部署。
   - 注：常规修改（`src/`、`public/`、`docs/`、`README.md`、`AGENTS.md` 等）常规推送即可；修改 `.github/workflows/` 需要带 `workflow` scope 的 GitHub 凭证。
3. 主动跟踪该次 Actions 运行状态直至成功，并确认线上地址返回 `HTTP 200` 及 `zfh-cloud:/srv/leonblog/site/current` 已切换至新 release 后，再向用户汇报上线结果（含 commit SHA 与生效版本）。

## 5. 运维与安全边界

- 只操作本博客相关目录与容器（`/srv/leonblog/site`、`/etc/leonblog/nginx.conf`、`leonblog-web`），不碰 `zfh-cloud` 上的 `spring-pocket`、`eosai-web`、`aimf` 等其他业务。
- 线上出现异常时，优先按 `README.md` 中的原子软链命令 1 秒回滚到上一 release，再在本地修复提交。
