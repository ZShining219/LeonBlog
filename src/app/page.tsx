import { ArticleList } from "@/components/article-list";
import { HomeExperience } from "@/components/home-experience";
import { PageTransition } from "@/components/page-transition";
import { SectionHeader } from "@/components/section-header";
import { articles } from "@/lib/content";

export default function Home() {
  return (
    <PageTransition>
      <HomeExperience />

      {articles.length > 0 && (
        <section className="section container" aria-labelledby="latest-title">
          <SectionHeader id="latest-title" title="工程札记" href="/journal/" action="全部札记" />
          <ArticleList articles={articles.slice(0, 3)} />
        </section>
      )}
    </PageTransition>
  );
}
