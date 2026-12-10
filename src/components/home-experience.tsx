"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowDownRight, ArrowUpRight, LayoutGrid, Maximize2 } from "lucide-react";
import { site, works, type ProjectZone, type Work } from "@/lib/content";
import { CvmDiagram } from "./cvm-diagram";
import { EosDirectorStage } from "./eos-director-stage";
import { FocusDeckStage } from "./focus-deck-stage";
import { HeroName } from "./hero-name";
import { MagneticLink } from "./magnetic-link";
import { ResearchOsDiagram } from "./research-os-diagram";
import { SpringPocketStage } from "./spring-pocket-stage";
import { TraceQrStage } from "./trace-qr-stage";

const FINE_POINTER = "(hover: hover) and (pointer: fine)";
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function SpecimenPreview({ slug }: { slug: ProjectZone }) {
  if (slug === "spring-pocket") {
    return (
      <div className="spec-sp" aria-hidden="true">
        <div className="spec-sp-phone">
          <img src="/showcase/spring-pocket/theme-spring.webp" alt="" width={402} height={874} loading="lazy" />
        </div>
        <div className="spec-sp-phone is-back">
          <img src="/showcase/spring-pocket/ai-review.webp" alt="" width={402} height={874} loading="lazy" />
        </div>
        <div className="spec-sp-swatches">
          <i style={{ background: "#4f7a3c" }} />
          <i style={{ background: "#2f6f8c" }} />
          <i style={{ background: "#a8553f" }} />
        </div>
        <span className="spec-sp-stamp">像素手账 · 三端一体</span>
      </div>
    );
  }

  if (slug === "cvm") {
    return (
      <div className="spec-cvm" aria-hidden="true">
        <div className="spec-cvm-head">
          <span className="spec-led is-ok" />
          <span>断代理即断网 · 四平面隔离</span>
        </div>
        <svg viewBox="0 0 320 116" className="spec-cvm-svg">
          <rect x="8" y="18" width="76" height="34" rx="4" className="sc-box" />
          <text x="46" y="39" textAnchor="middle" className="sc-txt">虚拟机网卡</text>
          <rect x="116" y="18" width="88" height="34" rx="4" className="sc-box is-hi" />
          <text x="160" y="39" textAnchor="middle" className="sc-txt">用户态网闸</text>
          <rect x="236" y="18" width="76" height="34" rx="4" className="sc-box" />
          <text x="274" y="39" textAnchor="middle" className="sc-txt">指定代理</text>
          <path d="M 84 35 L 116 35 M 204 35 L 236 35" className="sc-line" />
          <path d="M 84 35 L 116 35 M 204 35 L 236 35" className="sc-pulse" />

          <rect x="8" y="70" width="96" height="32" rx="4" className="sc-box" />
          <text x="56" y="90" textAnchor="middle" className="sc-txt">64 路串口复用</text>
          <rect x="136" y="70" width="176" height="32" rx="4" className="sc-box" />
          <text x="224" y="90" textAnchor="middle" className="sc-txt">本机 + 多台远端并发</text>
          <path d="M 104 86 L 136 86" className="sc-line" />
          <path d="M 104 86 L 136 86" className="sc-pulse" />
        </svg>
      </div>
    );
  }

  if (slug === "research-os") {
    return (
      <div className="spec-ros" aria-hidden="true">
        <div className="spec-ros-header">
          <span>实验可溯源 · 多机协同</span>
          <span className="spec-ros-seal">513 篇本地库</span>
        </div>
        <div className="spec-ros-tree">
          <div className="spec-ros-node is-root">
            <span className="spec-ros-dot" />
            <span>本地总控 · 科学评审</span>
          </div>
          <div className="spec-ros-branches">
            <div className="spec-ros-node">
              <span className="spec-ros-dot" />
              <span>单写防冲突锁</span>
            </div>
            <div className="spec-ros-node">
              <span className="spec-ros-dot" />
              <span>多台 GPU 节点</span>
            </div>
            <div className="spec-ros-node">
              <span className="spec-ros-dot" />
              <span>四联收据账本</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (slug === "focus-deck") {
    return (
      <div className="spec-fd" aria-hidden="true">
        <div className="spec-fd-orb">
          <span className="spec-fd-ring" />
          <span className="spec-fd-core">FD</span>
        </div>
        <div className="spec-fd-panel">
          <div className="spec-fd-row">
            <span className="mono">SwiftUI 悬浮舱</span>
            <span className="mono spec-fd-pill">0 Token</span>
          </div>
          <div className="spec-fd-chips">
            <span>项目归类</span>
            <span>自动周报</span>
            <span>简历维护</span>
            <span>组会 PPT</span>
          </div>
          <div className="spec-fd-mem">
            <span className="mono">RSS 24 MB / 45 MB</span>
            <div className="spec-fd-bar">
              <i style={{ width: "44%" }} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (slug === "trace-qr") {
    return (
      <div className="spec-tq" aria-hidden="true">
        <div className="spec-tq-qr">
          <svg viewBox="0 0 64 64" className="spec-tq-svg">
            <rect x="4" y="4" width="18" height="18" rx="2" fill="none" stroke="currentColor" strokeWidth="3" />
            <rect x="9" y="9" width="8" height="8" rx="1" fill="currentColor" />
            <rect x="42" y="4" width="18" height="18" rx="2" fill="none" stroke="currentColor" strokeWidth="3" />
            <rect x="47" y="9" width="8" height="8" rx="1" fill="currentColor" />
            <rect x="4" y="42" width="18" height="18" rx="2" fill="none" stroke="currentColor" strokeWidth="3" />
            <rect x="9" y="47" width="8" height="8" rx="1" fill="currentColor" />
            <rect x="28" y="8" width="6" height="6" fill="currentColor" />
            <rect x="28" y="20" width="6" height="6" fill="currentColor" />
            <rect x="28" y="30" width="8" height="8" fill="currentColor" />
            <rect x="42" y="28" width="6" height="6" fill="currentColor" />
            <rect x="52" y="28" width="8" height="8" fill="currentColor" />
            <rect x="30" y="44" width="6" height="6" fill="currentColor" />
            <rect x="42" y="42" width="8" height="8" fill="currentColor" />
            <rect x="52" y="52" width="8" height="8" fill="currentColor" />
            <rect x="30" y="54" width="8" height="6" fill="currentColor" />
          </svg>
          <span className="spec-tq-scan" />
        </div>
        <div className="spec-tq-meta">
          <div className="spec-tq-top">
            <span className="mono">NO.000000</span>
            <span className="spec-tq-seal">改资料不换码</span>
          </div>
          <div className="spec-tq-tabs">
            <span className="is-on">溯源信息</span>
            <span>品牌介绍</span>
            <span>真皮养护</span>
          </div>
          <span className="mono spec-tq-foot">口令哈希 · 1–5 图自适配 · 审计留痕</span>
        </div>
      </div>
    );
  }

  return (
    <div className="spec-eos" aria-hidden="true">
      <div className="spec-eos-bar">
        <span>
          <i className="eos-rec-dot" /> 5 个专职编导 · 39 个剪辑工具
        </span>
        <span className="mono">00:18</span>
      </div>
      <div className="spec-eos-tracks">
        <div className="spec-track">
          <span>编导</span>
          <div className="spec-clip is-gold" style={{ width: "26%" }}>方向提案</div>
          <div className="spec-clip is-teal" style={{ width: "32%" }}>代码门禁</div>
          <div className="spec-clip is-gold" style={{ width: "34%" }}>评审修复</div>
        </div>
        <div className="spec-track">
          <span>调度</span>
          <div className="spec-clip is-dim" style={{ width: "20%" }}>报价</div>
          <div className="spec-clip is-gold" style={{ width: "44%" }}>云端多模态 + 工具库</div>
          <div className="spec-clip is-teal" style={{ width: "28%" }}>本地剪辑</div>
        </div>
        <div className="spec-track">
          <span>记忆</span>
          <div className="spec-clip is-teal" style={{ width: "56%" }}>每 30 分钟蒸馏爆款模式</div>
          <div className="spec-clip is-dim" style={{ width: "36%" }}>自动混音</div>
        </div>
        <div className="spec-playhead" />
      </div>
    </div>
  );
}

function ProjectShowcaseCard({
  work,
  onOpen,
  onHover,
}: {
  work: Work;
  onOpen: (slug: ProjectZone) => void;
  onHover: (slug: ProjectZone | null) => void;
}) {
  const cardRef = useRef<HTMLElement>(null);
  const rafRef = useRef(0);

  const handleMove = useCallback((e: React.PointerEvent<HTMLElement>) => {
    const el = cardRef.current;
    if (!el) return;
    if (!window.matchMedia(FINE_POINTER).matches || window.matchMedia(REDUCED_MOTION).matches) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * 3.6;
    const ry = (px - 0.5) * 4.4;
    const gx = Math.round(px * 100);
    const gy = Math.round(py * 100);

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      el.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
      el.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
      el.style.setProperty("--gx", `${gx}%`);
      el.style.setProperty("--gy", `${gy}%`);
    });
  }, []);

  const handleLeave = useCallback(() => {
    const el = cardRef.current;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (el) {
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    }
    onHover(null);
  }, [onHover]);

  return (
    <article
      ref={cardRef}
      className={`float-card style-${work.slug}`}
      data-zone={work.slug}
      onPointerEnter={() => onHover(work.slug)}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      <span className="float-glint" aria-hidden="true" />

      <button
        type="button"
        className="float-card-trigger"
        onClick={() => onOpen(work.slug)}
        aria-label={`展开 ${work.name} 架构详情`}
      >
        <div className="float-card-top">
          <span className="mono float-code">{work.code}</span>
          <span className="float-eyebrow">{work.eyebrow}</span>
          <span className="float-expand-hint">
            <Maximize2 size={12} strokeWidth={1.8} aria-hidden />
            展开看细节
          </span>
        </div>

        <div className="float-card-specimen">
          <SpecimenPreview slug={work.slug} />
        </div>

        <div className="float-card-body">
          <h3 className="float-card-title">{work.name}</h3>
          <p className="float-card-sub">{work.subtitle}</p>
          <div className="float-card-facts">
            {work.highlights.map((h) => (
              <span key={h.label} className="float-fact">
                <b>{h.label}</b> {h.value}
              </span>
            ))}
          </div>
        </div>
      </button>

      <div className="float-card-foot">
        <span className="float-status">{work.status}</span>
        <Link href={`/work/${work.slug}/`} transitionTypes={["nav-forward"]} className="float-detail-link">
          <span>完整介绍</span>
          <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden />
        </Link>
      </div>
    </article>
  );
}

export function HomeExperience() {
  const [activeSlug, setActiveSlug] = useState<ProjectZone | null>(null);
  const [hoverSlug, setHoverSlug] = useState<ProjectZone | null>(null);

  const theaterRef = useRef<HTMLElement>(null);
  const moodSlug: ProjectZone | null = activeSlug ?? hoverSlug;
  const activeWork: Work | undefined = activeSlug ? works.find((w) => w.slug === activeSlug) : undefined;

  useEffect(() => {
    const root = document.documentElement;
    if (moodSlug) root.dataset.bleed = moodSlug;
    else delete root.dataset.bleed;
    return () => {
      delete root.dataset.bleed;
    };
  }, [moodSlug]);

  const openProject = useCallback((slug: ProjectZone, scrollIntoTheater = false) => {
    setActiveSlug(slug);
    if (scrollIntoTheater) {
      requestAnimationFrame(() => {
        theaterRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  }, []);

  return (
    <div className="home-canvas" data-bleed={moodSlug ?? "host"}>
      {/* 首页开场 */}
      <section className="hero-editorial">
        <div className="container hero-grid">
          <div className="hero-left">
            <div className="hero-eyebrow-row">
              <span className="hero-dot" aria-hidden />
              <span className="hero-status-text">{site.status}</span>
            </div>

            <HeroName name={site.name} />

            <p className="hero-tagline">{site.tagline}</p>

            <div className="hero-actions">
              <MagneticLink href="#theater" className="button button-primary">
                浏览近期项目
                <ArrowDownRight size={18} strokeWidth={1.75} aria-hidden />
              </MagneticLink>
              <Link href="/work/" className="text-link">
                全部项目
              </Link>
              <Link href="/about/" className="text-link">
                关于我
              </Link>
            </div>
          </div>

          {/* 右侧：当前项目速览，随数据自动增长 */}
          <aside className="hero-console" aria-label="近期项目速览">
            <div className="hero-console-head">
              <span>近期项目</span>
              <span>持续更新中</span>
            </div>
            <ul className="hero-console-list">
              {works.map((w) => (
                <li
                  key={w.slug}
                  data-zone={w.slug}
                  className={moodSlug === w.slug ? "is-lit" : undefined}
                  onMouseEnter={() => setHoverSlug(w.slug)}
                  onMouseLeave={() => setHoverSlug(null)}
                >
                  <button type="button" className="hero-console-row" onClick={() => openProject(w.slug, true)}>
                    <span className="mono hc-code">{w.code}</span>
                    <span className="hc-main">
                      <strong>{w.name}</strong>
                      <span>{w.eyebrow}</span>
                    </span>
                    <span className="hc-swatch" aria-hidden />
                  </button>
                </li>
              ))}
            </ul>
            <div className="hero-console-foot">
              <span>点击任一项直接展开架构图，后续新项目会陆续加入</span>
            </div>
          </aside>
        </div>
      </section>

      {/* 项目区：明确边界的 2×2 卡片网格 → 点击平滑展开交互详情 */}
      <section
        ref={theaterRef}
        id="theater"
        className={`theater${activeSlug ? " is-expanded" : ""}`}
        data-zone={activeSlug ?? undefined}
        aria-label="项目展示"
      >
        <div className="container theater-inner">
          <div className="theater-bar">
            <div>
              <span className="theater-kicker">{activeSlug ? "已展开项目" : "近期作品 · 长期沉淀"}</span>
              <h2>{activeWork ? `${activeWork.code} · ${activeWork.name}` : "点开任意项目，看交互与架构"}</h2>
            </div>

            <div>
              {activeSlug ? (
                <div className="theater-dock" role="tablist" aria-label="切换项目">
                  {works.map((w) => (
                    <button
                      key={w.slug}
                      type="button"
                      role="tab"
                      aria-selected={w.slug === activeSlug}
                      data-zone={w.slug}
                      className={`dock-pill${w.slug === activeSlug ? " is-active" : ""}`}
                      onClick={() => openProject(w.slug)}
                    >
                      <span className="mono">{w.code}</span>
                      <span>
                        {w.slug === "eos-studio"
                          ? "EOS 工作台"
                          : w.slug === "trace-qr"
                            ? "溯源码"
                            : w.name}
                      </span>
                    </button>
                  ))}
                  <button type="button" className="dock-close" onClick={() => setActiveSlug(null)}>
                    <LayoutGrid size={14} strokeWidth={1.8} aria-hidden />
                    <span>返回列表</span>
                  </button>
                </div>
              ) : (
                <span className="theater-hint">目前收录 {works.length} 个项目，持续增加中</span>
              )}
            </div>
          </div>

          <div className="theater-viewport">
            {!activeWork && (
              <div className="float-grid">
                {works.map((work) => (
                  <ProjectShowcaseCard
                    key={work.slug}
                    work={work}
                    onOpen={(slug) => openProject(slug)}
                    onHover={setHoverSlug}
                  />
                ))}
              </div>
            )}

            {activeWork && (
              <div key={activeWork.slug} className={`stage-shell style-${activeWork.slug}`} data-zone={activeWork.slug}>
                <header className="stage-head">
                  <div className="stage-head-left">
                    <div className="zone-kicker-row">
                      <span className="mono zone-code">{activeWork.code}</span>
                      <span className="zone-eyebrow">{activeWork.eyebrow}</span>
                      <span className="zone-status">{activeWork.status}</span>
                    </div>
                    <p className="stage-sub">{activeWork.subtitle}</p>
                  </div>

                  <div className="stage-head-right">
                    <div className="stage-pair">
                      <div>
                        <span>要解决的问题</span>
                        <p>{activeWork.problem}</p>
                      </div>
                      <div>
                        <span>怎么做</span>
                        <p>{activeWork.solution}</p>
                      </div>
                    </div>
                    <Link
                      href={`/work/${activeWork.slug}/`}
                      transitionTypes={["nav-forward"]}
                      className="zone-detail-link"
                    >
                      <span>打开独立专页</span>
                      <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden />
                    </Link>
                  </div>
                </header>

                <div className="stage-body">
                  {activeWork.slug === "spring-pocket" && <SpringPocketStage />}
                  {activeWork.slug === "cvm" && <CvmDiagram />}
                  {activeWork.slug === "research-os" && <ResearchOsDiagram />}
                  {activeWork.slug === "eos-studio" && <EosDirectorStage defaultTab="director" />}
                  {activeWork.slug === "focus-deck" && <FocusDeckStage />}
                  {activeWork.slug === "trace-qr" && <TraceQrStage />}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
