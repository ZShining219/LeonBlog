"use client";

import Link from "next/link";
import { useRef } from "react";
import { useMagnetic } from "@/lib/pointer";

/** 带磁吸反馈的链接按钮：向指针偏移最多 6px，离开后缓慢回位。 */
export function MagneticLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  useMagnetic(ref);
  return (
    <Link ref={ref} href={href} className={`magnetic ${className ?? ""}`}>
      <span className="magnetic-inner">{children}</span>
    </Link>
  );
}
