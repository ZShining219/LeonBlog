import { PageTransition } from "@/components/page-transition";
import { WorksBrowser } from "@/components/works-browser";

export const metadata = { title: "作品" };

export default function WorksPage() {
  return (
    <PageTransition>
      <div className="container page">
        <header className="page-header">
          <h1>项目目录</h1>
          <p className="page-lede">
            这里记录我做过的产品和系统，按领域分类，后续会持续补充。点开任意项目可看具体交互与架构。
          </p>
        </header>
        <WorksBrowser />
      </div>
    </PageTransition>
  );
}
