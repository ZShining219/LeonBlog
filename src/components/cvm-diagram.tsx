"use client";

import { useState } from "react";
import { cvmData, type CvmModeId } from "@/lib/projects";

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
  // Guest VM 内部 (左侧框 x: 24..340)
  { id: "claude", x: 42, y: 66, w: 136, h: 56, title: "Claude Code", sub: "清洗环境 · 独立凭据" },
  { id: "singbox", x: 196, y: 66, w: 128, h: 56, title: "sing-box TUN", sub: "DoH · IPv4 only" },
  { id: "nftables", x: 196, y: 152, w: 128, h: 52, title: "nftables 兜底", sub: "仅放行 skuid 出口" },
  { id: "hostmux", x: 42, y: 186, w: 136, h: 56, title: "host-mux (64路)", sub: "CLAUDE_CODE_SHELL" },
  { id: "sharefs", x: 42, y: 274, w: 136, h: 52, title: "9p + bindfs 共享", sub: "501↔1000 · 遮蔽密钥" },
  { id: "sshfs", x: 196, y: 274, w: 128, h: 52, title: "远端 SSHFS", sub: "按会话挂载目录" },

  // Host 网闸 & 路由桥 (中间框 x: 372..638)
  { id: "netgate", x: 390, y: 92, w: 230, h: 64, title: "pcvm-netgate (gVisor)", sub: ":1080 出口熔断 · :1083 白名单直连" },
  { id: "bridge", x: 390, y: 194, w: 230, h: 56, title: "pcvm-hostbridge", sub: "热更新 -upstreams 免重启路由" },
  { id: "localexec", x: 390, y: 274, w: 230, h: 52, title: "本机执行器", sub: "macBroker / PowerShell 工具链" },

  // External / Remote (右侧框 x: 670..936)
  { id: "proxy", x: 688, y: 66, w: 230, h: 52, title: "本地代理链 / 上游代理", sub: "启动前地理与时区漂移校验" },
  { id: "api", x: 688, y: 136, w: 230, h: 48, title: "Anthropic API 远端视图", sub: "恒定硬件预设 · TLS · 出口 IP" },
  { id: "hostlink", x: 688, y: 204, w: 230, h: 52, title: "pcvm-hostlink 直连 SSH", sub: "绕开代理 · permitopen 受限密钥" },
  { id: "remoteexec", x: 688, y: 274, w: 230, h: 52, title: "多台远端 Linux 执行器", sub: "并发算力 · internal-sftp 文件视图" },
];

const EDGES: { id: string; d: string; label?: { x: number; y: number; text: string } }[] = [
  // Egress chain
  { id: "e-tun", d: "M 178 94 L 196 94" },
  { id: "e-nft", d: "M 260 122 L 260 152" },
  { id: "e-eth", d: "M 324 178 L 356 178 L 356 120 L 390 120", label: { x: 356, y: 108, text: "eth0 帧" } },
  { id: "e-up", d: "M 620 110 L 654 110 L 654 92 L 688 92" },
  { id: "e-api", d: "M 803 118 L 803 136" },
  // HostExec serial chain
  { id: "e-mux", d: "M 110 122 L 110 186" },
  { id: "e-serial", d: "M 178 222 L 390 222", label: { x: 284, y: 240, text: "非 IP 串口 Mux" } },
  { id: "e-local", d: "M 505 250 L 505 274" },
  { id: "e-share", d: "M 178 300 L 390 300", label: { x: 284, y: 318, text: "本地文件零拷贝" } },
  // Remote chain
  { id: "e-link", d: "M 620 226 L 688 226" },
  { id: "e-sshfs", d: "M 803 256 L 803 274" },
  { id: "e-direct", d: "M 324 294 L 360 294 L 360 138 L 390 138 M 620 138 L 656 138 L 656 296 L 688 296", label: { x: 505, y: 174, text: ":1083 白名单直连 SFTP" } },
];

/**
 * ClaudeVM 交互式四平面网络链路架构图。
 * 支持切换 3 种工作模式，点击任意模块即显示该模块的职责与解决的问题。
 */
export function CvmDiagram() {
  const [modeId, setModeId] = useState<CvmModeId>("egress");
  const [selectedId, setSelectedId] = useState<string>("netgate");

  const mode = cvmData.modes.find((m) => m.id === modeId) ?? cvmData.modes[0];
  const detail = cvmData.nodeDetails[selectedId] ?? cvmData.nodeDetails.netgate;

  const selectMode = (id: CvmModeId) => {
    setModeId(id);
    if (id === "egress") setSelectedId("netgate");
    else if (id === "local") setSelectedId("bridge");
    else setSelectedId("hostlink");
  };

  return (
    <div className="arch-panel arch-cvm">
      <div className="arch-toolbar">
        <div className="arch-tabs" role="tablist" aria-label="切换 CVM 架构视角">
          {cvmData.modes.map((m) => (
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
          viewBox="0 0 960 356"
          role="img"
          aria-label={`ClaudeVM 架构拓扑图：${mode.label}`}
        >
          {/* 三个物理边界容器 */}
          <g className="arch-zone-boxes">
            <rect x="24" y="20" width="316" height="320" rx="10" className="arch-boundary" />
            <text x="40" y="44" className="arch-boundary-label">
              01 · Linux 虚拟机内（独立身份与指纹）
            </text>

            <rect x="372" y="20" width="266" height="320" rx="10" className="arch-boundary is-mid" />
            <text x="388" y="44" className="arch-boundary-label">
              02 · 宿主机控制面与网闸（Mac / Win）
            </text>

            <rect x="670" y="20" width="266" height="320" rx="10" className="arch-boundary" />
            <text x="686" y="44" className="arch-boundary-label">
              03 · 外网代理出口与远端服务器
            </text>
          </g>

          {/* 连线层 */}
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

          {/* 可交互模块节点 */}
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

      {/* 底部检视条：严格 2 栏简洁输出 */}
      <div className="arch-inspector" aria-live="polite">
        <div className="arch-inspector-head">
          <span className="mono arch-inspector-zone">{detail.zone}</span>
          <strong>{detail.title}</strong>
        </div>
        <dl className="arch-inspector-grid">
          <div>
            <dt className="mono">模块职责</dt>
            <dd>{detail.role}</dd>
          </div>
          <div>
            <dt className="mono">解决的问题</dt>
            <dd>{detail.solves}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
