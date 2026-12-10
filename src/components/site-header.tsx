"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { site } from "@/lib/content";
import { type IndicatorRect, useIndicator } from "@/lib/indicator";
import { SiteScrollBar } from "./site-scroll-bar";
import { ThemeToggle } from "./theme-toggle";

const NAV = [
  { href: "/work/", label: "作品" },
  { href: "/journal/", label: "札记" },
  { href: "/about/", label: "关于" },
];

export function SiteHeader() {
  const path = usePathname();
  const linksRef = useRef<HTMLDivElement>(null);
  const active = useIndicator(linksRef, '[aria-current="page"]', path);
  const [hover, setHover] = useState<IndicatorRect | null>(null);
  const [hovering, setHovering] = useState(false);

  return (
    // 转场时导航锚定不动（见 globals.css 的 site-header 规则）
    <header className="site-header" style={{ viewTransitionName: "site-header" }}>
      <div className="container site-header-inner">
        <Link href="/" className="site-brand">
          {site.name}
        </Link>
        <nav className="site-nav" aria-label="主导航">
          <div className="site-nav-links" ref={linksRef} onPointerLeave={() => setHovering(false)}>
            <span
              className="nav-hover"
              aria-hidden
              style={{
                opacity: hovering && hover ? 1 : 0,
                width: hover?.w ?? 0,
                transform: `translateX(${hover?.x ?? 0}px)`,
              }}
            />
            <span
              className="nav-indicator"
              aria-hidden
              style={{
                opacity: active ? 1 : 0,
                transform: `translateX(${active ? active.x + active.w / 2 - 7 : 0}px)`,
              }}
            />
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="site-nav-link"
                aria-current={path.startsWith(item.href.slice(0, -1)) ? "page" : undefined}
                onPointerEnter={(e) => {
                  setHover({ x: e.currentTarget.offsetLeft, w: e.currentTarget.offsetWidth });
                  setHovering(true);
                }}
              >
                {item.label}
              </Link>
            ))}
          </div>
          <ThemeToggle />
        </nav>
      </div>
      <SiteScrollBar />
    </header>
  );
}
