"use client";

import { type RefObject, useEffect } from "react";

const FINE_POINTER = "(hover: hover) and (pointer: fine)";
const REDUCED = "(prefers-reduced-motion: reduce)";

/** 只有精确指针、且没有要求减少动态效果时，才启用跟随指针的效果。 */
function pointerEffectsAllowed() {
  return matchMedia(FINE_POINTER).matches && !matchMedia(REDUCED).matches;
}

/**
 * 把指针在元素内的位置写入 --mx / --my（px），供 CSS 光斑使用。
 * 事件只记录数值，每帧最多写一次。
 */
export function usePointerVars<T extends HTMLElement>(ref: RefObject<T | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !pointerEffectsAllowed()) return;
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
      if (!raf) raf = requestAnimationFrame(write);
    };
    el.addEventListener("pointermove", move);
    return () => {
      el.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, [ref]);
}

/**
 * 磁吸：元素向指针偏移，最多 max px；离开后由 CSS 过渡回位。
 * 偏移写入 --mag-x / --mag-y。
 */
export function useMagnetic<T extends HTMLElement>(ref: RefObject<T | null>, max = 6) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !pointerEffectsAllowed()) return;
    let raf = 0;
    let dx = 0;
    let dy = 0;
    const write = () => {
      raf = 0;
      el.style.setProperty("--mag-x", `${dx}px`);
      el.style.setProperty("--mag-y", `${dy}px`);
    };
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const clamp = (v: number) => Math.max(-max, Math.min(max, v));
      dx = clamp((e.clientX - (r.left + r.width / 2)) * 0.25);
      dy = clamp((e.clientY - (r.top + r.height / 2)) * 0.35);
      if (!raf) raf = requestAnimationFrame(write);
    };
    const leave = () => {
      dx = 0;
      dy = 0;
      if (!raf) raf = requestAnimationFrame(write);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(raf);
    };
  }, [ref, max]);
}
