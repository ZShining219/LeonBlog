"use client";

import { useState } from "react";
import { researchOsData, type ResearchModeId } from "@/lib/projects";

type NodeBox = {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  sub: string;
};

const NODES: NodeBox[] = [
  // Row 1: 本地控制面 (Local Mac)
  { id: "human", x: 36, y: 56, w: 168, h: 54, title: "研究者决策口", sub: "确认卡 · 分歧裁决" },
  { id: "orchestrator", x: 234, y: 56, w: 196, h: 54, title: "总控 Orchestrator", sub: "意图对齐 · 状态机编排" },
  { id: "director", x: 460, y: 56, w: 204, h: 54, title: "科学负责人 Director", sub: "读原生收据 · 方法评审" },
  { id: "sentinel", x: 694, y: 56, w: 230, h: 54, title: "安全与巡逻哨兵", sub: "机械30m + 判断45m 审计" },

  // Row 2: 权限隔离、跨机总线与知识底座
  { id: "ops", x: 36, y: 158, w: 196, h: 56, title: "单写工程代理", sub: "独占远端写锁 · 零冲突" },
  { id: "watcher", x: 256, y: 158, w: 174, h: 56, title: "只读遥测监视器", sub: "只盯 PID / 退出收据" },
  { id: "agentbus", x: 454, y: 158, w: 210, h: 56, title: "AgentBus + 断线自愈", sub: "文件信箱 · 五段结构收据" },
  { id: "kb", x: 694, y: 158, w: 230, h: 56, title: "本地专家知识库", sub: "513 篇 BM25 · SHA-256 校验" },

  // Row 3: 异构 GPU 算力面与账本沉淀
  { id: "gpuA", x: 36, y: 266, w: 244, h: 58, title: "远端 GPU 节点 A", sub: "单卡仿真线 · 遗留会话只读保护" },
  { id: "supervisor", x: 306, y: 266, w: 190, h: 58, title: "单槽 Supervisor", sub: "flock 锁 · 绑核 · 硬超时" },
  { id: "gpuB", x: 520, y: 266, w: 204, h: 58, title: "远端 GPU 节点 B", sub: "多卡 + 容器隔离 · 过夜队列" },
  { id: "ledger", x: 748, y: 266, w: 176, h: 58, title: "双层实验账本", sub: "runs.jsonl + 飞书归档" },
];

const EDGES: { id: string; d: string; label?: { x: number; y: number; text: string } }[] = [
  { id: "r-ho", d: "M 204 83 L 234 83" },
  { id: "r-od", d: "M 430 83 L 460 83" },
  { id: "r-oo", d: "M 290 110 L 290 134 L 134 134 L 134 158" },
  { id: "r-ow", d: "M 343 110 L 343 158" },
  { id: "r-sen", d: "M 430 96 L 694 96", label: { x: 562, y: 132, text: "高危命令拦截" } },
  { id: "r-bus", d: "M 562 110 L 562 158" },
  { id: "r-kb", d: "M 809 110 L 809 158" },
  { id: "r-sup", d: "M 134 214 L 134 232 L 401 232 L 401 266", label: { x: 266, y: 227, text: "单写锁下发" } },
  { id: "r-ga", d: "M 500 214 L 500 232 L 158 232 L 158 266" },
  { id: "r-gb", d: "M 496 295 L 520 295 M 600 214 L 600 266" },
  { id: "r-rec", d: "M 724 295 L 748 295 M 836 214 L 836 266", label: { x: 836, y: 233, text: "四联收据落账" } },
];

/**
 * Research OS 多设备多 Agent 科研总控拓扑图。
 */
export function ResearchOsDiagram() {
  const [modeId, setModeId] = useState<ResearchModeId>("hierarchy");
  const [selectedId, setSelectedId] = useState<string>("orchestrator");

  const mode = researchOsData.modes.find((m) => m.id === modeId) ?? researchOsData.modes[0];
  const detail = researchOsData.nodeDetails[selectedId] ?? researchOsData.nodeDetails.orchestrator;

  const selectMode = (id: ResearchModeId) => {
    setModeId(id);
    if (id === "hierarchy") setSelectedId("orchestrator");
    else if (id === "overnight") setSelectedId("supervisor");
    else setSelectedId("kb");
  };

  return (
    <div className="arch-panel arch-research">
      <div className="arch-toolbar">
        <div className="arch-tabs" role="tablist" aria-label="切换科研总控架构视角">
          {researchOsData.modes.map((m) => (
            <button
              key={m.id}
              type="button"
              role="tab"
              aria-selected={m.id === modeId}
              className={`arch-tab${m.id === modeId ? " is-active" : ""}`}
              onClick={() => selectMode(m.id)}
            >
              <span>{m.label}</span>
              <span className="mono arch-tab-badge">{m.badge}</span>
            </button>
          ))}
        </div>
        <p className="arch-summary">{mode.summary}</p>
      </div>

      <div className="arch-canvas-scroll">
        <svg
          className="arch-svg"
          viewBox="0 0 960 350"
          role="img"
          aria-label={`Research OS 多设备科研总控图：${mode.label}`}
        >
          {/* 三层横向域边界 */}
          <g className="arch-zone-boxes">
            <rect x="20" y="18" width="920" height="106" rx="10" className="arch-boundary" />
            <text x="36" y="40" className="arch-boundary-label">
              第一层 · 本地总控与科学评审（Mac）
            </text>

            <rect x="20" y="134" width="920" height="94" rx="10" className="arch-boundary is-mid" />
            <text x="36" y="151" className="arch-boundary-label">
              第二层 · 角色分权、跨机信箱与本地知识库
            </text>

            <rect x="20" y="242" width="920" height="96" rx="10" className="arch-boundary" />
            <text x="924" y="259" textAnchor="end" className="arch-boundary-label">
              第三层 · 远端 GPU 节点与实验账本
            </text>
          </g>

          {/* 连线 */}
          <g className="arch-edges">
            {EDGES.map((edge) => {
              const active = mode.activeEdges.includes(edge.id);
              return (
                <g key={edge.id}>
                  <path d={edge.d} className={`arch-edge${active ? " is-active" : ""}`} />
                  {active && <path d={edge.d} className="arch-edge-pulse" />}
                  {edge.label && active && (
                    <text x={edge.label.x} y={edge.label.y} textAnchor="middle" className="arch-edge-label">
                      {edge.label.text}
                    </text>
                  )}
                </g>
              );
            })}
          </g>

          {/* 节点 */}
          <g className="arch-nodes">
            {NODES.map((n) => {
              const active = mode.activeNodes.includes(n.id);
              const selected = selectedId === n.id;
              return (
                <g
                  key={n.id}
                  tabIndex={0}
                  role="button"
                  aria-pressed={selected}
                  aria-label={`${n.title}：${n.sub}`}
                  className={`arch-node${active ? " is-active" : ""}${selected ? " is-selected" : ""}`}
                  onClick={() => setSelectedId(n.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedId(n.id);
                    }
                  }}
                >
                  <rect x={n.x} y={n.y} width={n.w} height={n.h} rx="8" className="arch-node-rect" />
                  <text x={n.x + 12} y={n.y + 23} className="arch-node-title">
                    {n.title}
                  </text>
                  <text x={n.x + 12} y={n.y + 41} className="arch-node-sub">
                    {n.sub}
                  </text>
                </g>
              );
            })}
          </g>
        </svg>
      </div>

      <div className="arch-inspector" aria-live="polite">
        <div className="arch-inspector-head">
          <span className="mono arch-inspector-zone">{detail.zone}</span>
          <strong>{detail.title}</strong>
        </div>
        <dl className="arch-inspector-grid">
          <div>
            <dt className="mono">节点职责</dt>
            <dd>{detail.role}</dd>
          </div>
          <div>
            <dt className="mono">防错与治理价值</dt>
            <dd>{detail.solves}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
