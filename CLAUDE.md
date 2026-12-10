# LeonBlog — 开发与设计协作约定

动手前先读 `AGENTS.md`（Git、CI/CD 与上线约束）、`docs/design.md`（v5 视觉与交互唯一依据）与 `README.md`（目录结构与维护流程）。

## 目标与设计
- 面向导师、招聘方、合作者与同行的个人作品展厅与工程博客；站点名为 `Leon`。
- 当前为 **v5**（交互式产品展厅与工程简历）：非对称精密 Hero + 破碎像素承接带 + 2×2 悬浮展品矩阵与渐进展开舞台 + 四项目异构视觉基因（详见 `docs/design.md`）。
- `docs/design.md` 是视觉、交互和前端约定的唯一依据，改设计先改规范，再改代码。
- 保持移动端适配、键盘导航、浏览器返回与 `prefers-reduced-motion` 支持。
- 严格遵守真实性与脱敏红线：不得编造经历、指标、联系方式或外链；公开仓库中不出现服务器 IP、内部课题号、AppID 或凭证。

## 项目边界
- 本目录是独立前端仓库（独立 `.git`，上游 `https://github.com/ZShining219/LeonBlog.git`），不是父级 CVM 仓库的一部分。操作 Git 前确认仓库根为本目录。
- 修改范围默认限定本目录；不擅自修改其他项目或服务器上的无关服务。
- 线上发布统一走 `git push origin main` → GitHub Actions（`.github/workflows/deploy.yml`），禁止手工覆盖服务器发布目录；未经用户明确部署授权不执行 `git push`。

## 代码结构
- `src/lib/content.ts`：站点基础信息、作品概览（`works`）、札记文章（`articles`）及派生工具。
- `src/lib/projects.ts`：四大项目的结构化展台数据与架构模块定义。
- `src/lib/content.test.ts`：数据一致性与脱敏红线单元测试（禁止外链/IP 泄露、slug 唯一性等）。
- `src/lib/theme.ts` / `indicator.ts` / `pointer.ts`：主题防闪烁脚本、滚条与指针交互工具。
- `src/components/`：页面与展台组件（`home-experience.tsx`、四项目专属交互展台等）。
- `src/app/globals.css`：设计 token 与全站样式分段。
- `src/app/`：首页、`work/`（列表与详情）、`journal/`（列表与文章）、`about/`、`not-found`。
- `public/`：自有静态资源与展台素材（如 `public/showcase/`）。

## 本地开发与验证
- 环境要求：Node.js 24、npm 11（静态导出 `output: "export"`，`trailingSlash: true`）。
- 常用命令：`npm ci` / `npm run dev`（`http://127.0.0.1:4317`）/ `npm test` / `npm run build` / `npm start`（本地预览 `out/`）。
- 每次改动交付前必须通过 `npm test` 与 `npm run build`，并在本地 `main` 分支完成语义化 `git commit`（未获部署授权前不 `git push`）。
- 如在 Linux VM 的 9P 共享盘下开发，避免在 9P 目录执行 `npm ci` 或删除已 bind mount 的 `node_modules`；`next build` 清理 `out/` 偶发 `ENOTEMPTY` 时可先 `rm -rf out` 再构建。
