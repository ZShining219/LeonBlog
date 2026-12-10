import type { ProjectZone } from "@/lib/content";
import { cvmData, eosData, focusDeckData, researchOsData, springPocketData, traceQrData } from "@/lib/projects";
import { CvmDiagram } from "./cvm-diagram";
import { EosDirectorStage } from "./eos-director-stage";
import { FocusDeckStage } from "./focus-deck-stage";
import { ResearchOsDiagram } from "./research-os-diagram";
import { SpringPocketStage } from "./spring-pocket-stage";
import { TraceQrStage } from "./trace-qr-stage";

/**
 * 作品详情页深度视觉拆解：
 * 按项目 slug 呈现对应风格的交互架构图、模块矩阵与流程结构，消灭长文字墙。
 */
export function ProjectDetail({ slug }: { slug: ProjectZone }) {
  if (slug === "spring-pocket") {
    return (
      <div className="detail-stack">
        <section className="detail-block" aria-labelledby="sp-stage-h">
          <div className="detail-block-head">
            <h2 id="sp-stage-h">小程序交互与快速记账</h2>
          </div>
          <SpringPocketStage />
        </section>

        <section className="detail-block" aria-labelledby="sp-gallery-h">
          <div className="detail-block-head">
            <h2 id="sp-gallery-h">多主题与实机界面</h2>
          </div>
          <div className="sp-gallery">
            {springPocketData.gallery.map((g) => (
              <figure key={g.src} className="sp-gallery-card" data-reveal>
                <div className="sp-gallery-frame">
                  <img src={g.src} alt={`${g.title}：${g.caption}`} loading="lazy" width={402} height={874} />
                </div>
                <figcaption>
                  <strong>{g.title}</strong>
                  <span>{g.caption}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      </div>
    );
  }

  if (slug === "cvm") {
    return (
      <div className="detail-stack">
        <section className="detail-block" aria-labelledby="cvm-topo-h">
          <div className="detail-block-head">
            <h2 id="cvm-topo-h">网络链路与本地 / 远端切换</h2>
          </div>
          <CvmDiagram />
        </section>

        <section className="detail-block" aria-labelledby="cvm-planes-h">
          <div className="detail-block-head">
            <h2 id="cvm-planes-h">四条互不干扰的网络通道</h2>
          </div>
          <div className="plane-grid">
            {cvmData.fourPlanes.map((p) => (
              <div key={p.plane} className="plane-card" data-reveal>
                <span className="mono plane-tag">{p.plane}</span>
                <h3>{p.name}</h3>
                <p className="mono plane-path">{p.path}</p>
                <p className="plane-guarantee">{p.guarantee}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="detail-block" aria-labelledby="cvm-fp-h">
          <div className="detail-block-head">
            <h2 id="cvm-fp-h">设备指纹、时钟与环境防串号</h2>
          </div>
          <div className="shield-grid">
            {cvmData.fingerprintShields.map((s, idx) => (
              <div key={s.title} className="shield-card" data-reveal>
                <span className="mono">0{idx + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="detail-block" aria-labelledby="cvm-mod-h">
          <div className="detail-block-head">
            <h2 id="cvm-mod-h">功能模块划分</h2>
          </div>
          <div className="module-grid">
            {cvmData.modules.map((m) => (
              <div key={m.id} className="module-card" data-reveal>
                <div className="module-card-top">
                  <span className="mono">{m.layer}</span>
                  <span className="mono module-tech">{m.tech}</span>
                </div>
                <h3>{m.name}</h3>
                <p className="module-role">{m.role}</p>
                <p className="module-solves">
                  <span className="mono">解决</span>
                  {m.solves}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  if (slug === "research-os") {
    return (
      <div className="detail-stack">
        <section className="detail-block" aria-labelledby="ros-topo-h">
          <div className="detail-block-head">
            <h2 id="ros-topo-h">多设备与多角色协作结构</h2>
          </div>
          <ResearchOsDiagram />
        </section>

        <section className="detail-block" aria-labelledby="ros-gov-h">
          <div className="detail-block-head">
            <h2 id="ros-gov-h">一次实验从设计到入账的流程</h2>
          </div>
          <ol className="flow-strip">
            {researchOsData.governancePipeline.map((item) => (
              <li key={item.step} className="flow-node" data-reveal>
                <span className="mono flow-step">{item.step}</span>
                <strong>{item.title}</strong>
                <p>{item.detail}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="detail-block" aria-labelledby="ros-mod-h">
          <div className="detail-block-head">
            <h2 id="ros-mod-h">核心模块与防错设计</h2>
          </div>
          <div className="module-grid">
            {researchOsData.modules.map((m) => (
              <div key={m.id} className="module-card" data-reveal>
                <div className="module-card-top">
                  <span className="mono">{m.layer}</span>
                  <span className="mono module-tech">{m.tech}</span>
                </div>
                <h3>{m.name}</h3>
                <p className="module-role">{m.role}</p>
                <p className="module-solves">
                  <span className="mono">解决</span>
                  {m.solves}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  if (slug === "focus-deck") {
    return (
      <div className="detail-stack">
        <section className="detail-block" aria-labelledby="fd-stage-h">
          <div className="detail-block-head">
            <h2 id="fd-stage-h">灵动岛悬浮舱与四合一工作台</h2>
          </div>
          <FocusDeckStage />
        </section>

        <section className="detail-block" aria-labelledby="fd-flow-h">
          <div className="detail-block-head">
            <h2 id="fd-flow-h">从桌面驻留到风格记忆进化的闭环</h2>
          </div>
          <ol className="flow-strip">
            {focusDeckData.pipeline.map((item) => (
              <li key={item.step} className="flow-node" data-reveal>
                <span className="mono flow-step">{item.step}</span>
                <strong>{item.title}</strong>
                <p>{item.detail}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="detail-block" aria-labelledby="fd-mod-h">
          <div className="detail-block-head">
            <h2 id="fd-mod-h">核心模块与资源护栏</h2>
          </div>
          <div className="module-grid">
            {focusDeckData.modules.map((m) => (
              <div key={m.id} className="module-card" data-reveal>
                <div className="module-card-top">
                  <span className="mono">{m.layer}</span>
                  <span className="mono module-tech">{m.tech}</span>
                </div>
                <h3>{m.name}</h3>
                <p className="module-role">{m.role}</p>
                <p className="module-solves">
                  <span className="mono">解决</span>
                  {m.solves}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  if (slug === "trace-qr") {
    return (
      <div className="detail-stack">
        <section className="detail-block" aria-labelledby="tq-stage-h">
          <div className="detail-block-head">
            <h2 id="tq-stage-h">客户扫码验真与三栏交互沙盒</h2>
          </div>
          <TraceQrStage />
        </section>

        <section className="detail-block" aria-labelledby="tq-flow-h">
          <div className="detail-block-head">
            <h2 id="tq-flow-h">一物一码从建档到审计迁移的全流程</h2>
          </div>
          <ol className="flow-strip">
            {traceQrData.pipeline.map((item) => (
              <li key={item.step} className="flow-node" data-reveal>
                <span className="mono flow-step">{item.step}</span>
                <strong>{item.title}</strong>
                <p>{item.detail}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="detail-block" aria-labelledby="tq-mod-h">
          <div className="detail-block-head">
            <h2 id="tq-mod-h">核心架构与安全交付</h2>
          </div>
          <div className="module-grid">
            {traceQrData.modules.map((m) => (
              <div key={m.id} className="module-card" data-reveal>
                <div className="module-card-top">
                  <span className="mono">{m.layer}</span>
                  <span className="mono module-tech">{m.tech}</span>
                </div>
                <h3>{m.name}</h3>
                <p className="module-role">{m.role}</p>
                <p className="module-solves">
                  <span className="mono">解决</span>
                  {m.solves}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  // eos-studio: 重点展开编导 Agent 层级 + 统一工具调度总线 + 平台级交付
  return (
    <div className="detail-stack">
      <section className="detail-block" aria-labelledby="eos-director-h">
        <div className="detail-block-head">
          <h2 id="eos-director-h">编导 Agent 分层与记忆蒸馏</h2>
        </div>
        <EosDirectorStage defaultTab="director" />
      </section>

      <section className="detail-block" aria-labelledby="eos-bus-h">
        <div className="detail-block-head">
          <h2 id="eos-bus-h">统一工具调用与调度层</h2>
        </div>
        <EosDirectorStage defaultTab="toolbus" />
      </section>

      <section className="detail-block" aria-labelledby="eos-plat-h">
        <div className="detail-block-head">
          <h2 id="eos-plat-h">完整平台交付流程</h2>
        </div>
        <ol className="flow-strip is-dark">
          {eosData.platformPipeline.map((item) => (
            <li key={item.step} className="flow-node" data-reveal>
              <span className="mono flow-step">{item.step}</span>
              <strong>{item.title}</strong>
              <p>{item.detail}</p>
            </li>
          ))}
        </ol>
        <div className="eos-detail-specs">
          {eosData.platformSpecs.map((sp) => (
            <div key={sp.label} className="eos-detail-spec-card">
              <span className="mono">{sp.label}</span>
              <p>{sp.value}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
