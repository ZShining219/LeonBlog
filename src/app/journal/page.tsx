import { ArticleList } from "@/components/article-list";
import { PageTransition } from "@/components/page-transition";
import { articles } from "@/lib/content";

export const metadata = { title: "札记" };

export default function JournalPage() {
  return (
    <PageTransition>
      <div className="container page">
        <header className="page-header">
          <h1>札记</h1>
          <p className="page-lede">做项目时的一些取舍、踩坑和架构记录，慢慢补充。</p>
        </header>
        <ArticleList articles={articles} headingLevel="h2" />
      </div>
    </PageTransition>
  );
}
