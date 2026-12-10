import Link from "next/link";
import { PageTransition } from "@/components/page-transition";

export default function NotFound() {
  return (
    <PageTransition>
      <div className="container page">
        <header className="page-header">
          <h1>这里什么也没有</h1>
          <p className="page-lede">这个地址可能写错了，或者内容已经移走。</p>
        </header>
        <Link href="/" className="button button-primary">
          回到首页
        </Link>
      </div>
    </PageTransition>
  );
}
