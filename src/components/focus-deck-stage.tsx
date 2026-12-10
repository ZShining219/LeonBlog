"use client";

import { useState } from "react";
import { focusDeckData, type FocusDeckTabId } from "@/lib/projects";

/**
 * FocusDeck 专属交互舞台：
 * 左侧演示原生 macOS 52×52 灵动岛悬浮球 ↔ 展开看板折叠与内存回收；
 * 右侧切换四合一工作台引擎（项目看板 / 自动周报 / 简历维护 / 组会 PPT）查看工程架构。
 */
export function FocusDeckStage() {
  const [expanded, setExpanded] = useState(true);
  const [activeTab, setActiveTab] = useState<FocusDeckTabId>("board");

  const engine = focusDeckData.engines.find((e) => e.id === activeTab) ?? focusDeckData.engines[0];
  const rssMb = expanded ? 28 : 19;
  const rssPercent = Math.round((rssMb / 60) * 100);

  return (
    <div className="fd-stage">
      {/* 左栏：原生 macOS 灵动岛悬浮舱交互模拟 */}
      <div className="fd-sim">
        <div className="fd-sim-top">
          <div className="fd-window-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <span className="mono fd-sim-title">FocusDeck.app · SwiftUI NSPanel</span>
          <button
            type="button"
            className="fd-collapse-btn"
            onClick={() => setExpanded((v) => !v)}
            aria-pressed={!expanded}
          >
            {expanded ? "折叠回圆球" : "点击展开看板"}
          </button>
        </div>

        <div className={`fd-desktop-surface${expanded ? " is-open" : " is-orb"}`}>
          {!expanded ? (
            <div className="fd-orb-wrap">
              <button
                type="button"
                className="fd-orb-btn"
                onClick={() => setExpanded(true)}
                aria-label="点击灵动岛圆球展开 FocusDeck 悬浮看板"
              >
                <span className="fd-orb-ring" aria-hidden="true" />
                <span className="fd-orb-core">FD</span>
              </button>
              <div className="fd-orb-caption">
                <strong>52×52 灵动岛静默驻留</strong>
                <span>已销毁展开视图树 · 点击圆球按象限弹簧展开</span>
              </div>
            </div>
          ) : (
            <div className="fd-board-panel">
              <div className="fd-board-head">
                <div>
                  <span className="fd-live-dot" aria-hidden="true" />
                  <strong>{engine.label}</strong>
                </div>
                <span className="mono fd-board-badge">{engine.badge}</span>
              </div>

              <ul className="fd-board-list">
                {engine.items.map((item) => (
                  <li key={item.title} className={`fd-board-item is-${item.status}`}>
                    <span className="fd-item-dot" aria-hidden="true" />
                    <div>
                      <strong>{item.title}</strong>
                      <span>{item.meta}</span>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="fd-board-dock" role="tablist" aria-label="切换 FocusDeck 四合一引擎">
                {focusDeckData.engines.map((e) => (
                  <button
                    key={e.id}
                    type="button"
                    role="tab"
                    aria-selected={e.id === activeTab}
                    className={`fd-dock-btn${e.id === activeTab ? " is-active" : ""}`}
                    onClick={() => setActiveTab(e.id)}
                  >
                    {e.label.replace("项目与 Idea ", "").replace("与记忆", "").replace("持续", "")}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 底部实时 MemoryGuard 标尺 */}
        <div className="fd-mem-bar" aria-live="polite">
          <div className="fd-mem-head">
            <span className="mono">MemoryGuard · mach_task_basic_info</span>
            <span className="mono fd-mem-val">
              前端 {rssMb} MB / 后端 0 MB 常驻 · 0 Token
            </span>
          </div>
          <div className="fd-mem-track" aria-hidden="true">
            <span className="fd-mem-fill" style={{ width: `${rssPercent}%` }} />
            <i className="fd-mem-soft" title="45 MB 软上限" />
          </div>
        </div>
      </div>

      {/* 右栏：四引擎切换与架构拆解 */}
      <div className="fd-info">
        <div className="arch-tabs" role="tablist" aria-label="切换 FocusDeck 能力视角">
          {focusDeckData.engines.map((e) => (
            <button
              key={e.id}
              type="button"
              role="tab"
              aria-selected={e.id === activeTab}
              className={`arch-tab${e.id === activeTab ? " is-active" : ""}`}
              onClick={() => {
                setActiveTab(e.id);
                setExpanded(true);
              }}
            >
              <span>{e.label}</span>
              <span className="mono arch-tab-badge">{e.badge}</span>
            </button>
          ))}
        </div>

        <div className="fd-detail-card">
          <span className="mono fd-detail-kicker">{engine.trigger}</span>
          <h3>{engine.headline}</h3>
          <p>{engine.detail}</p>
          <div className="fd-safeguard">
            <span className="mono">工程护栏</span>
            <p>{engine.safeguard}</p>
          </div>
        </div>

        <dl className="fd-kpi-strip">
          {focusDeckData.memoryBudget.map((m) => (
            <div key={m.label}>
              <dt className="mono">{m.label}</dt>
              <dd className="mono fd-kpi-num">{m.value}</dd>
              <dd className="fd-kpi-note">{m.limit}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
