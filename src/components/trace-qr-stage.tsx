"use client";

import { useState } from "react";
import { Lock, ShieldCheck, Unlock } from "lucide-react";
import { traceQrData, type TraceScenarioId, type TraceSectionId } from "@/lib/projects";

/**
 * 皮革溯源码系统专属交互舞台：
 * 模拟手机扫码验真三态（首次验真 / 复查计数 / 访问密码门禁）、
 * 顶部三栏切换（溯源信息 / 品牌介绍 / 真皮养护）以及单图/多图自适配舞台。
 */
export function TraceQrStage() {
  const [scenarioId, setScenarioId] = useState<TraceScenarioId>("first");
  const [section, setSection] = useState<TraceSectionId>("trace");
  const [unlocked, setUnlocked] = useState(false);
  const [singlePhotoMode, setSinglePhotoMode] = useState(false);
  const [photoIdx, setPhotoIdx] = useState(0);

  const scenario = traceQrData.scenarios.find((s) => s.id === scenarioId) ?? traceQrData.scenarios[0];
  const photos = traceQrData.sampleRecord.photos;
  const activePhoto = photos[singlePhotoMode ? 0 : photoIdx];
  const isLocked = scenario.requiresPassword && !unlocked;

  const selectScenario = (id: TraceScenarioId) => {
    setScenarioId(id);
    setUnlocked(false);
    setSection("trace");
  };

  return (
    <div className="tq-stage">
      {/* 左侧：防伪扫码手机预览 */}
      <div className="tq-phone-col">
        <div className="tq-phone-shell">
          <div className="tq-phone-top">
            <span className="mono">短码 {scenario.code}</span>
            <span className="tq-seal-pill">
              <ShieldCheck size={13} strokeWidth={2} aria-hidden />
              改资料不换码
            </span>
          </div>

          {isLocked ? (
            <div className="tq-lock-gate">
              <div className="tq-lock-icon" aria-hidden="true">
                <Lock size={22} strokeWidth={1.8} />
              </div>
              <strong>客户专属访问门禁</strong>
              <p>该记录已启用访问口令（数据库仅存单向哈希，后台绝不回显原文）。</p>
              <button
                type="button"
                className="tq-unlock-btn"
                onClick={() => setUnlocked(true)}
              >
                <Unlock size={14} strokeWidth={2} aria-hidden />
                模拟口令校验解锁
              </button>
            </div>
          ) : (
            <div className="tq-phone-body">
              <div className="tq-tabs" role="tablist" aria-label="手机扫码页顶部三栏">
                {(
                  [
                    ["trace", "溯源信息"],
                    ["company", "品牌介绍"],
                    ["care", "真皮养护"],
                  ] as [TraceSectionId, string][]
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={section === id}
                    className={`tq-tab${section === id ? " is-active" : ""}`}
                    onClick={() => setSection(id)}
                  >
                    {label}
                  </button>
                ))}
              </div>

              {section === "trace" && (
                <div className="tq-trace-pane">
                  <div className="tq-verify-banner">
                    <strong>{scenario.statusText}</strong>
                    <span className="mono">首查：{scenario.firstSeen}</span>
                  </div>

                  {/* 非滑动商品图舞台（单图自动隐藏切换键） */}
                  <div className="tq-photo-stage" style={{ borderColor: activePhoto.tone }}>
                    <div className="tq-photo-visual" style={{ background: activePhoto.tone }}>
                      <span className="mono">{singlePhotoMode ? "单图模式" : activePhoto.tag}</span>
                      <strong>{activePhoto.title}</strong>
                      <small>{activePhoto.note}</small>
                    </div>
                    {!singlePhotoMode && (
                      <div className="tq-photo-controls">
                        <button
                          type="button"
                          onClick={() => setPhotoIdx((i) => (i - 1 + photos.length) % photos.length)}
                        >
                          上一张
                        </button>
                        <span className="mono">
                          {photoIdx + 1} / {photos.length}
                        </span>
                        <button type="button" onClick={() => setPhotoIdx((i) => (i + 1) % photos.length)}>
                          下一张
                        </button>
                      </div>
                    )}
                  </div>

                  <dl className="tq-field-list">
                    <div>
                      <dt>商品型号</dt>
                      <dd className="mono">{traceQrData.sampleRecord.model}</dd>
                    </div>
                    {traceQrData.sampleRecord.fields.map((f) => (
                      <div key={f.key}>
                        <dt>{f.key}</dt>
                        <dd>{f.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}

              {section === "company" && (
                <div className="tq-article-pane">
                  <span className="mono">公共内容 · 富文本统一维护</span>
                  <h4>品牌工艺介绍</h4>
                  <p>{traceQrData.sampleRecord.companyCopy}</p>
                </div>
              )}

              {section === "care" && (
                <div className="tq-article-pane">
                  <span className="mono">公共内容 · 一次编辑全站生效</span>
                  <h4>真皮日常养护指南</h4>
                  <p>{traceQrData.sampleRecord.careCopy}</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* 右侧：验真场景切换 + 单多图切换 + 后台机制 */}
      <div className="tq-info-col">
        <div className="arch-tabs" role="tablist" aria-label="切换防伪扫码测试场景">
          {traceQrData.scenarios.map((s) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={s.id === scenarioId}
              className={`arch-tab${s.id === scenarioId ? " is-active" : ""}`}
              onClick={() => selectScenario(s.id)}
            >
              <span>{s.label}</span>
              <span className="mono arch-tab-badge">{s.badge}</span>
            </button>
          ))}
        </div>

        <div className="tq-summary-card">
          <div className="tq-summary-head">
            <span className="mono">查验机制说明</span>
            <button
              type="button"
              className="tq-mode-toggle"
              onClick={() => setSinglePhotoMode((v) => !v)}
            >
              {singlePhotoMode ? "切换为多图舞台（3 张）" : "切换为单图自动隐藏控件"}
            </button>
          </div>
          <p>{scenario.summary}</p>
        </div>

        <div className="tq-arch-grid">
          {traceQrData.modules.map((m) => (
            <div key={m.id} className="tq-arch-card">
              <div className="tq-arch-top">
                <span className="mono">{m.layer}</span>
                <span className="mono">{m.tech}</span>
              </div>
              <h4>{m.name}</h4>
              <p>{m.solves}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
