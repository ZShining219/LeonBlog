import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

type PagerItem = { href: string; caption: string; title: string };

/** 上一个 / 下一个。上一个向右滑回（nav-back），下一个向左推进（nav-forward）。 */
export function Pager({ prev, next, label }: { prev?: PagerItem; next?: PagerItem; label: string }) {
  if (!prev && !next) return null;
  return (
    <nav className="pager" aria-label={label} data-reveal>
      {prev && (
        <Link href={prev.href} transitionTypes={["nav-back"]} className="pager-link prev">
          <span className="pager-caption">
            <ArrowLeft size={14} strokeWidth={1.75} aria-hidden />
            {prev.caption}
          </span>
          <span className="pager-title">{prev.title}</span>
        </Link>
      )}
      {next && (
        <Link href={next.href} transitionTypes={["nav-forward"]} className="pager-link next">
          <span className="pager-caption">
            {next.caption}
            <ArrowRight size={14} strokeWidth={1.75} aria-hidden />
          </span>
          <span className="pager-title">{next.title}</span>
        </Link>
      )}
    </nav>
  );
}
