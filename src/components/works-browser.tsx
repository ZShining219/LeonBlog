"use client";

import { ViewTransition, addTransitionType, startTransition, useRef, useState } from "react";
import { ALL, categories, filterWorks } from "@/lib/content";
import { useIndicator } from "@/lib/indicator";
import { ProjectCard } from "./project-card";

const ON_FILTER = { "work-filter": "auto", default: "none" };

export function WorksBrowser() {
  const [category, setCategory] = useState(ALL);
  const segRef = useRef<HTMLDivElement>(null);
  const pill = useIndicator(segRef, '[aria-pressed="true"]', category);
  const shown = filterWorks(category);

  const select = (name: string) => {
    if (name === category) return;
    startTransition(() => {
      addTransitionType("work-filter");
      setCategory(name);
    });
  };

  return (
    <>
      <div className="segmented" ref={segRef} role="group" aria-label="按项目领域筛选">
        <span
          className="segmented-pill"
          aria-hidden
          style={{ opacity: pill ? 1 : 0, width: pill?.w ?? 0, transform: `translateX(${pill?.x ?? 0}px)` }}
        />
        {categories.map((name) => (
          <button key={name} type="button" aria-pressed={name === category} onClick={() => select(name)}>
            {name}
          </button>
        ))}
      </div>
      {shown.length ? (
        <div className="project-grid">
          {shown.map((work, i) => (
            <ViewTransition key={work.slug} name={`work-${work.slug}`} default={ON_FILTER}>
              <ProjectCard work={work} index={i} headingLevel="h2" />
            </ViewTransition>
          ))}
        </div>
      ) : (
        <p className="empty-state">这个领域暂无项目。</p>
      )}
    </>
  );
}
