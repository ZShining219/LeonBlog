"use client";

import { type RefObject, useLayoutEffect, useState } from "react";

export type IndicatorRect = { x: number; w: number };

/**
 * 测量容器内被 selector 选中的元素位置，用于滑动指示器。
 * key 变化（例如路由或当前筛选）时重新测量；容器尺寸变化或字体加载后也会重新测量。
 */
export function useIndicator(
  containerRef: RefObject<HTMLElement | null>,
  selector: string,
  key: unknown,
): IndicatorRect | null {
  const [rect, setRect] = useState<IndicatorRect | null>(null);

  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const measure = () => {
      const el = container.querySelector<HTMLElement>(selector);
      setRect(el ? { x: el.offsetLeft, w: el.offsetWidth } : null);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(container);
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, [containerRef, selector, key]);

  return rect;
}
