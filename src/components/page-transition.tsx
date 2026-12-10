import { ViewTransition } from "react";

/**
 * 页面级转场。放在每个 page.tsx 里（不能放 layout，layout 跨导航常驻不会触发进出）。
 * nav-forward / nav-back 由 <Link transitionTypes> 标注，其余导航用淡出后上浮。
 * 作品筛选等页面内更新不触发页面转场。
 */
const MAP = {
  "nav-forward": "nav-forward",
  "nav-back": "nav-back",
  "work-filter": "none",
  default: "page-fade",
};

export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter={MAP} exit={MAP} default="none">
      <div className="page-transition">{children}</div>
    </ViewTransition>
  );
}
