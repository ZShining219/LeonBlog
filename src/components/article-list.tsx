import Link from "next/link";
import { ViewTransition } from "react";
import { ArrowRight } from "lucide-react";
import type { Article } from "@/lib/content";
import { MetaRow } from "./meta-row";

/** 文章行列表。标题与文章页同名配对，点开时变形到文章标题位置。 */
export function ArticleList({
  articles,
  headingLevel: Heading = "h3",
}: {
  articles: Article[];
  headingLevel?: "h2" | "h3";
}) {
  return (
    <ul className="article-list">
      {articles.map((article, i) => (
        <li key={article.slug} data-reveal style={{ "--i": i } as React.CSSProperties}>
          <Link href={`/journal/${article.slug}/`} transitionTypes={["nav-forward"]} className="article-row">
            <div className="article-row-main">
              <Heading className="article-row-title">
                <ViewTransition name={`article-title-${article.slug}`} share="morph" default="none">
                  <span className="vt-text">{article.title}</span>
                </ViewTransition>
              </Heading>
              <p className="article-row-excerpt">{article.excerpt}</p>
            </div>
            <MetaRow items={[article.date]} />
            <ArrowRight className="article-row-arrow" size={18} strokeWidth={1.75} aria-hidden />
          </Link>
        </li>
      ))}
    </ul>
  );
}
