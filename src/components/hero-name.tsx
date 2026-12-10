"use client";

import { useEffect, useRef } from "react";

/**
 * 首页名字：从遮罩下升起；指针在开场区域内移动时，一束琥珀色光沿文字移动。
 * 光的位置写入 --mx / --my，data-lit 控制光圈张开与收拢。
 */
export function HeroName({ name }: { name: string }) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = ref.current;
    const area = el?.closest<HTMLElement>(".hero");
    if (!el || !area) return;
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let x = 0;
    let y = 0;
    const write = () => {
      raf = 0;
      el.style.setProperty("--mx", `${x}px`);
      el.style.setProperty("--my", `${y}px`);
    };
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      x = e.clientX - r.left;
      y = e.clientY - r.top;
      el.dataset.lit = "";
      if (!raf) raf = requestAnimationFrame(write);
    };
    const leave = () => {
      delete el.dataset.lit;
    };
    area.addEventListener("pointermove", move);
    area.addEventListener("pointerleave", leave);
    return () => {
      area.removeEventListener("pointermove", move);
      area.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <h1 ref={ref} className="hero-name">
      <span className="hero-name-inner">{name}</span>
    </h1>
  );
}
