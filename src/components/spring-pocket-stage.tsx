"use client";

import { useState } from "react";
import { Camera, Check, Mic, Sparkles, Type } from "lucide-react";
import { springPocketData } from "@/lib/projects";

const MODE_ICONS = {
  image: Camera,
  voice: Mic,
  text: Type,
} as const;

/**
 * 春日口袋交互摘要剧场：
 * 1. 右侧真机支持 3 套像素主题实时换皮 + 4 个核心页面切换；
 * 2. 左侧提供“轻动作记账”交互沙盒（截图/语音/口语 → 离线解析链 → 一键确认票据）；
 * 3. 底部以极简视觉时间轴呈现 设计→开发→上线 全流程。
 */
export function SpringPocketStage({ compact = false }: { compact?: boolean }) {
  const [themeId, setThemeId] = useState(springPocketData.themes[0].id);
  const [screenId, setScreenId] = useState<string>("home");
  const [captureId, setCaptureId] = useState<string>("text");
  const [resolvedChip, setResolvedChip] = useState<Record<string, string>>({});

  const activeTheme = springPocketData.themes.find((t) => t.id === themeId) ?? springPocketData.themes[0];
  const activeScreen = springPocketData.screens.find((s) => s.id === screenId) ?? springPocketData.screens[0];
  const activeCapture =
    springPocketData.quickCaptureModes.find((m) => m.id === captureId) ?? springPocketData.quickCaptureModes[2];

  // 当切到“首页天气”时跟随主题换皮；切到其他功能屏时显示对应功能屏
  const phoneSrc = screenId === "home" ? activeTheme.screen : activeScreen.src;
  const phoneCaption =
    screenId === "home" ? `${activeTheme.name} · ${activeTheme.mood}` : activeScreen.caption;

  return (
    <div
      className="sp-stage"
      style={
        {
          "--sp-accent": activeTheme.accent,
          "--sp-tint": activeTheme.bg,
        } as React.CSSProperties
      }
    >
      <div className="sp-main-grid">
        {/* 左侧：设计理念 3 柱 + 轻动作记账交互摘要 */}
        <div className="sp-left">
          <div className="sp-pillars" aria-label="核心设计理念">
            {springPocketData.conceptPillars.map((p) => (
              <div key={p.tag} className="sp-pillar">
                <span className="mono sp-pillar-tag">{p.tag}</span>
                <h4>{p.title}</h4>
                <p>{p.detail}</p>
              </div>
            ))}
          </div>

          <div className="sp-sandbox" aria-label="轻动作记账交互摘要">
            <div className="sp-sandbox-head">
              <div className="sp-sandbox-title">
                <Sparkles size={15} strokeWidth={1.8} aria-hidden />
                <span>轻动作记账 · 交互摘要</span>
              </div>
              <span className="mono sp-badge">{activeCapture.badge}</span>
            </div>

            <div className="sp-mode-tabs" role="tablist" aria-label="快速记账输入方式">
              {springPocketData.quickCaptureModes.map((m) => {
                const Icon = MODE_ICONS[m.id as keyof typeof MODE_ICONS];
                const selected = m.id === captureId;
                return (
                  <button
                    key={m.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    className={`sp-mode-tab${selected ? " is-active" : ""}`}
                    onClick={() => {
                      setCaptureId(m.id);
                      if (screenId === "ai") setScreenId("ai");
                    }}
                  >
                    <Icon size={14} strokeWidth={1.8} aria-hidden />
                    <span>{m.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="sp-sandbox-body">
              <div className="sp-input-bubble">
                <span className="mono sp-micro-label">输入动作</span>
                <p>{activeCapture.inputMock}</p>
              </div>

              <ol className="sp-pipe" aria-label="离线解析链路">
                {activeCapture.pipeline.map((step, i) => (
                  <li key={step}>
                    <span className="mono sp-pipe-num">0{i + 1}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>

              <div className="sp-tickets" aria-label="一键核对候选账单">
                {activeCapture.result.map((row) => {
                  const key = `${captureId}-${row.merchant}`;
                  const picked = resolvedChip[key];
                  return (
                    <div key={key} className={`sp-ticket${row.chips.length && !picked ? " is-warn" : ""}`}>
                      <div className="sp-ticket-top">
                        <span className="sp-ticket-check" aria-hidden>
                          <Check size={12} strokeWidth={2.5} />
                        </span>
                        <strong>{row.merchant}</strong>
                        <span className="mono sp-ticket-amt">{row.amount}</span>
                      </div>
                      <div className="sp-ticket-meta">
                        <span>{picked ?? row.category}</span>
                        <span className="sp-ticket-flag">{picked ? "已一键确认" : row.flag}</span>
                      </div>
                      {row.chips.length > 0 && (
                        <div className="sp-ticket-chips" role="group" aria-label="一键确认选项">
                          {row.chips.map((chip) => (
                            <button
                              key={chip}
                              type="button"
                              className={`sp-chip${picked === chip ? " is-picked" : ""}`}
                              onClick={() => setResolvedChip((prev) => ({ ...prev, [key]: chip }))}
                            >
                              {chip}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* 右侧：可交互真机展示（主题实时换皮 + 页面切换） */}
        <div className="sp-right">
          <div className="sp-controls">
            <div className="sp-control-group">
              <span className="mono sp-micro-label">实时换皮 · 10 Token 模板</span>
              <div className="sp-theme-pills" role="group" aria-label="切换像素主题">
                {springPocketData.themes.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    className={`sp-theme-pill${themeId === t.id && screenId === "home" ? " is-active" : ""}`}
                    onClick={() => {
                      setThemeId(t.id);
                      setScreenId("home");
                    }}
                  >
                    <span className="sp-dots" aria-hidden>
                      {t.dot.map((c) => (
                        <i key={c} style={{ background: c }} />
                      ))}
                    </span>
                    <span>{t.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="sp-control-group">
              <span className="mono sp-micro-label">核心界面</span>
              <div className="sp-screen-tabs" role="tablist" aria-label="切换小程序页面">
                {springPocketData.screens.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={screenId === s.id}
                    className={`sp-screen-tab${screenId === s.id ? " is-active" : ""}`}
                    onClick={() => setScreenId(s.id)}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <figure className="sp-phone-wrap">
            <div className="sp-phone-bezel">
              <div className="sp-phone-island" aria-hidden />
              <img
                key={phoneSrc}
                src={phoneSrc}
                alt={`春日口袋 · ${phoneCaption}`}
                width={402}
                height={874}
                className="sp-phone-img"
              />
            </div>
            <figcaption className="sp-phone-caption">{phoneCaption}</figcaption>
          </figure>
        </div>
      </div>

      {/* 底部：从功能设计到微信上线的 5 步全流程条 */}
      {!compact && (
        <div className="sp-lifecycle" aria-label="设计、开发与上线全流程">
          <div className="sp-lifecycle-head">
            <span>从想法到微信上线的完整过程</span>
          </div>
          <ol className="flow-strip">
            {springPocketData.lifecycle.map((item) => (
              <li key={item.step} className="flow-node">
                <span className="mono flow-step">{item.step}</span>
                <strong>{item.title}</strong>
                <p>{item.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}
