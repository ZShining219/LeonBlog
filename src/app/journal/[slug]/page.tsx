import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { ArrowLeft } from "lucide-react";
import { MetaRow } from "@/components/meta-row";
import { PageTransition } from "@/components/page-transition";
import { Pager } from "@/components/pager";
import { ReadingProgress } from "@/components/reading-progress";
import { articles, neighbors } from "@/lib/content";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return { title: articles.find((a) => a.slug === slug)?.title ?? "札记" };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) notFound();
  const { prev, next } = neighbors(articles, article);

  return (
    <>
      <ReadingProgress />
      <PageTransition>
        <article className="container container-narrow page">
          <Link href="/journal/" transitionTypes={["nav-back"]} className="back-link">
            <ArrowLeft size={16} strokeWidth={1.75} aria-hidden />
            札记
          </Link>
          <header className="article-header">
            {/* 标题与文章行同名配对，从列表位置变形过来 */}
            <h1>
              <ViewTransition name={`article-title-${article.slug}`} share="morph" default="none">
                <span className="vt-text">{article.title}</span>
              </ViewTransition>
            </h1>
            <div data-reveal style={{ "--i": 1 } as React.CSSProperties}>
              <MetaRow items={[article.category, article.date, article.read]} />
            </div>
            {article.demo && (
              <p className="demo-note" data-reveal style={{ "--i": 2 } as React.CSSProperties}>
                这是示例文章，用来展示阅读排版。
              </p>
            )}
          </header>
          <div className="prose">
            {article.sections.map((section) => (
              <section key={section.title} data-reveal>
                <h2>{section.title}</h2>
                {section.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </section>
            ))}
          </div>
          <Pager
            label="上一篇和下一篇"
            prev={prev && { href: `/journal/${prev.slug}/`, caption: "上一篇", title: prev.title }}
            next={next && { href: `/journal/${next.slug}/`, caption: "下一篇", title: next.title }}
          />
        </article>
      </PageTransition>
    </>
  );
}
