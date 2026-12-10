import { hasDemoContent, site } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container site-footer-inner">
        <span>© 2026 {site.name}</span>
        {hasDemoContent && <span>作品与文章目前为示例内容</span>}
      </div>
    </footer>
  );
}
