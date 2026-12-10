import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageTransition } from "@/components/page-transition";
import { site } from "@/lib/content";

export const metadata = { title: "关于" };

export default function AboutPage() {
  return (
    <PageTransition>
      <div className="container page about-page">
        <div className="about">
          <div className="about-main">
            <h1 className="page-title">关于我</h1>
            {site.intro.map((p, i) => (
              <p key={p} data-reveal style={{ "--i": i } as React.CSSProperties}>
                {p}
              </p>
            ))}
            {(site.email || site.github) && (
              <div className="contact" data-reveal style={{ "--i": site.intro.length } as React.CSSProperties}>
                {site.email && (
                  <a className="button button-primary" href={`mailto:${site.email}`}>
                    {site.email}
                  </a>
                )}
                {site.github && (
                  <a className="button" href={site.github} target="_blank" rel="noopener noreferrer">
                    GitHub
                    <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden />
                  </a>
                )}
              </div>
            )}
          </div>

          {site.now.length > 0 && (
            <aside className="now-card" aria-labelledby="now-title" data-reveal style={{ "--i": 2 } as React.CSSProperties}>
              <h2 id="now-title">正在推进</h2>
              <ul className="now-list">
                {site.now.map((item) => (
                  <li key={item.title}>
                    <div>
                      <strong>{item.title}</strong>
                      <span>{item.detail}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </aside>
          )}
        </div>

        <section className="about-cap-section" aria-labelledby="cap-title">
          <h2 id="cap-title" className="about-cap-heading">
            目前在做和沉淀的方向
          </h2>
          <div className="hero-matrix">
            {site.capabilities.map((cap) => (
              <Link key={cap.slug} href={`/work/${cap.slug}/`} className="hero-cap-card" data-zone={cap.slug}>
                <div className="hero-cap-top">
                  <span className="mono">{cap.code}</span>
                  <span className="hero-cap-proj">{cap.project}</span>
                </div>
                <strong>{cap.title}</strong>
                <span>{cap.focus}</span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
