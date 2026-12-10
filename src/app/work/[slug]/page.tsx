import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { ArrowLeft } from "lucide-react";
import { MetaRow } from "@/components/meta-row";
import { PageTransition } from "@/components/page-transition";
import { Pager } from "@/components/pager";
import { ProjectDetail } from "@/components/project-detail";
import { neighbors, works } from "@/lib/content";

export function generateStaticParams() {
  return works.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return { title: works.find((w) => w.slug === slug)?.name ?? "作品" };
}

export default async function WorkPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const work = works.find((w) => w.slug === slug);
  if (!work) notFound();
  const { prev, next } = neighbors(works, work);

  return (
    <PageTransition>
      <div className={`work-detail-shell style-${work.slug}`} data-zone={work.slug}>
        <article className="container page work-detail">
          <Link href="/work/" transitionTypes={["nav-back"]} className="back-link">
            <ArrowLeft size={16} strokeWidth={1.75} aria-hidden />
            全部项目
          </Link>

          <header className="work-detail-hero">
            <div className="zone-kicker-row">
              <span className="mono zone-code">{work.code}</span>
              <span className="zone-eyebrow">{work.eyebrow}</span>
              <span className="mono zone-status">{work.status}</span>
            </div>

            <h1>
              <ViewTransition name={`work-title-${work.slug}`} share="morph" default="none">
                <span className="vt-text">{work.name}</span>
              </ViewTransition>
            </h1>

            <p className="page-lede">{work.subtitle}</p>

            <MetaRow items={[work.year, work.category, ...work.tags]} />

            <div className="detail-summary-bar">
              <div className="detail-summary-pair">
                <div>
                  <span className="mono">核心痛点</span>
                  <p>{work.problem}</p>
                </div>
                <div>
                  <span className="mono">架构与设计解法</span>
                  <p>{work.solution}</p>
                </div>
              </div>
              <dl className="detail-kpi-grid">
                {work.highlights.map((h) => (
                  <div key={h.label}>
                    <dt className="mono">{h.label}</dt>
                    <dd>{h.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </header>

          <ProjectDetail slug={work.slug} />

          <Pager
            label="上一件和下一件项目"
            prev={prev && { href: `/work/${prev.slug}/`, caption: "上一个项目", title: prev.name }}
            next={next && { href: `/work/${next.slug}/`, caption: "下一个项目", title: next.name }}
          />
        </article>
      </div>
    </PageTransition>
  );
}
