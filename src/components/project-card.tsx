"use client";

import Link from "next/link";
import { ViewTransition, useRef } from "react";
import { ArrowRight } from "lucide-react";
import type { Work } from "@/lib/content";
import { usePointerVars } from "@/lib/pointer";

/**
 * 作品目录页异构风格大卡片：
 * 复用 style-<slug> 几何工艺类，彻底拉开四个项目的造型区分度。
 */
export function ProjectCard({
  work,
  index = 0,
  headingLevel: Heading = "h2",
}: {
  work: Work;
  index?: number;
  headingLevel?: "h2" | "h3";
}) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  usePointerVars(cardRef);

  return (
    <Link
      ref={cardRef}
      href={`/work/${work.slug}/`}
      transitionTypes={["nav-forward"]}
      className={`project-card style-${work.slug} spotlight`}
      data-zone={work.slug}
      data-reveal
      style={{ "--i": index } as React.CSSProperties}
    >
      <div className="project-card-top">
        <div className="project-card-meta">
          <span className="mono project-code">{work.code}</span>
          <span className="project-eyebrow">{work.eyebrow}</span>
        </div>
        <span className="mono project-status">{work.status}</span>
      </div>

      <div className="project-card-head">
        <Heading className="project-card-name">
          <ViewTransition name={`work-title-${work.slug}`} share="morph" default="none">
            <span className="vt-text">{work.name}</span>
          </ViewTransition>
        </Heading>
        <span className="project-card-go" aria-hidden>
          完整架构
          <ArrowRight size={16} strokeWidth={1.75} />
        </span>
      </div>

      <p className="project-card-subtitle">{work.subtitle}</p>

      <div className="project-card-pair">
        <div>
          <span className="mono">痛点</span>
          <p>{work.problem}</p>
        </div>
        <div>
          <span className="mono">设计</span>
          <p>{work.solution}</p>
        </div>
      </div>

      <dl className="project-card-highlights">
        {work.highlights.map((h) => (
          <div key={h.label}>
            <dt className="mono">{h.label}</dt>
            <dd>{h.value}</dd>
          </div>
        ))}
      </dl>

      <ul className="tag-list project-card-tags" aria-label="关键标签">
        {work.tags.map((t) => (
          <li key={t} className="tag">
            {t}
          </li>
        ))}
      </ul>
    </Link>
  );
}
