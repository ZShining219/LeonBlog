"use client";

import { useEffect } from "react";

/**
 * 滚动揭示：给元素加 data-reveal（可配 style="--i: n" 控制先后），
 * 进入视口时加上 data-in，由 CSS 完成上浮淡入。只播放一次。
 * 隐藏状态只在 <html class="js"> 下生效，脚本失效时内容照常显示。
 */
export function RevealObserver() {
  useEffect(() => {
    // 开发模式下 Strict Mode 会清掉 <html> 上由内联脚本加的 class，这里补回。
    document.documentElement.classList.add("js");
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-in", "");
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.08 },
    );
    const scan = () => {
      document.querySelectorAll("[data-reveal]:not([data-in])").forEach((el) => io.observe(el));
    };
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
  return null;
}
