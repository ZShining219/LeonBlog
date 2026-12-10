"use client";

import { useState } from "react";
import type { EosFocusId } from "@/lib/projects";

type ArchNode = {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  sub: string;
  tone?: "gold" | "teal" | "ink";
};

type ArchEdge = {
  id: string;
  d: string;
  tone?: "gold" | "teal";
  label?: { x: number; y: number; text: string };
};

type NodeDoc = {
  zone: string;
  title: string;
  mechanism: string;
  solves: string;
};

/* ==========================================================================
   视角 01：编导 Agent 层级 + Harness 门禁 + 自进化记忆蒸馏（SVG 架构）
   ========================================================================== */
const DIRECTOR_NODES: ArchNode[] = [
  // Col 1: 入口与锚点层 (x: 28..208)
  { id: "anchor", x: 32, y: 56, w: 176, h: 52, title: "商品锚点分析", sub: "图分角色 · 确认 mustShow", tone: "ink" },
  { id: "breakdown", x: 32, y: 122, w: 176, h: 52, title: "参考视频滑窗拆解", sub: "切镜对齐 + ASR / OCR", tone: "ink" },
  { id: "materials", x: 32, y: 188, w: 176, h: 52, title: "素材与画布上下文", sub: "≤20素材 / ≤30节点拓扑", tone: "ink" },

  // Col 2: 五大专职编导中枢 (x: 244..456)
  { id: "commerce", x: 248, y: 48, w: 204, h: 42, title: "CommerceDirector", sub: "一键成片 · 提案与剧本", tone: "gold" },
  { id: "replication", x: 248, y: 98, w: 204, h: 42, title: "ReplicationDirector", sub: "爆款反推 · ≤120s 分段", tone: "gold" },
  { id: "editing", x: 248, y: 148, w: 204, h: 42, title: "EditingAgent", sub: "对话剪辑 · v2 多轨剪辑单", tone: "gold" },
  { id: "intent", x: 248, y: 198, w: 204, h: 42, title: "IntentWorker + Optimizer", sub: "分镜草稿 → 厂商提示词编译", tone: "gold" },
  { id: "imagestudio", x: 248, y: 248, w: 204, h: 42, title: "ImageStudioAgent", sub: "节点拓扑 + 参考图契约锁", tone: "gold" },

  // Col 3: 编导 Harness 门禁与修复闭环 (x: 492..710)
  { id: "propose", x: 498, y: 52, w: 204, h: 48, title: "Propose 方向提案", sub: "融合商品事实与记忆模式", tone: "gold" },
  { id: "codegate", x: 498, y: 114, w: 204, h: 52, title: "确定性代码门禁", sub: "首句≤1s · 商品≤3.5s · 语速", tone: "teal" },
  { id: "critic", x: 498, y: 180, w: 204, h: 52, title: "Critic 7 维评审", sub: "方向≥75 / 脚本≥86 · 禁编造", tone: "teal" },
  { id: "repair", x: 498, y: 246, w: 204, h: 46, title: "Repair 修复 & 确认卡", sub: "≤3轮修复 · 保留最高分稿", tone: "gold" },

  // Col 4: 自进化创意记忆蒸馏模块 (x: 740..932)
  { id: "intake", x: 744, y: 52, w: 184, h: 48, title: "30m 样本摄取", sub: "用户翻拍 + 罗盘热榜", tone: "teal" },
  { id: "judge", x: 744, y: 114, w: 184, h: 52, title: "Judge 双维定级", sub: "LLM 7维工艺 + 保守市场分", tone: "teal" },
  { id: "distill", x: 744, y: 180, w: 184, h: 52, title: "Merge 蒸馏衰减", sub: "14d/60d 半衰期 · 控上限", tone: "teal" },
  { id: "pacebgm", x: 744, y: 246, w: 184, h: 46, title: "语速基线 + 配乐库", sub: "实测前3s字密 · 去人声标签", tone: "teal" },
];

const DIRECTOR_EDGES: ArchEdge[] = [
  { id: "d1", d: "M 208 82 L 248 69", tone: "gold" },
  { id: "d2", d: "M 208 148 L 248 119", tone: "gold" },
  { id: "d3", d: "M 208 214 L 248 169 M 208 214 L 248 219 M 208 214 L 248 269", tone: "gold" },
  { id: "d4", d: "M 452 76 L 498 76 M 452 169 L 476 169 L 476 140 L 498 140", tone: "gold" },
  { id: "d5", d: "M 600 100 L 600 114 M 600 166 L 600 180 M 600 232 L 600 246", tone: "teal" },
  { id: "d6", d: "M 702 268 L 722 268 L 722 140 L 702 140", tone: "gold", label: { x: 722, y: 204, text: "修" } },
  // 记忆蒸馏内部流 + 回灌到编导提案与门禁（走顶/底外缘通道，零压字）
  { id: "m1", d: "M 836 100 L 836 114 M 836 166 L 836 180 M 836 232 L 836 246", tone: "teal" },
  { id: "m2", d: "M 836 292 L 836 314 L 600 314 L 600 292 M 836 52 L 836 8 L 600 8 L 600 52", tone: "teal", label: { x: 718, y: 312, text: "记忆模式 + 语速基线回灌编导与门禁" } },
];

/* ==========================================================================
   视角 02：统一工具调用与调度总线（一整类统一抽象调度 SVG）
   ========================================================================== */
const TOOLBUS_NODES: ArchNode[] = [
  // Row 1: 调用契约与计量入口
  { id: "agentcaller", x: 32, y: 44, w: 274, h: 52, title: "5 大编导 Agent + 39 工具契约", sub: "JSON Schema 声明式调用 · 10 项 Skill 懒加载", tone: "gold" },
  { id: "tokengw", x: 334, y: 44, w: 294, h: 52, title: "Loopback Token 计量网关", sub: "127.0.0.1 临时令牌 · 封顶 · 缓存命中记账", tone: "gold" },
  { id: "costcard", x: 656, y: 44, w: 272, h: 52, title: "付费确认卡 & 预览门禁", sub: "免费预览先行 · 高费工具强制停顿确认", tone: "teal" },

  // Row 2: 中枢统一调度总线（一整类调度原语）
  { id: "preflight", x: 42, y: 138, w: 204, h: 54, title: "01 统一预检与报价", sub: "入参校验 · 统一算价 · 权限检查", tone: "gold" },
  { id: "ledgerhold", x: 266, y: 138, w: 204, h: 54, title: "02 账务冻结与幂等", sub: "1e-5元账本冻结 · requestId 防重", tone: "gold" },
  { id: "pools", x: 490, y: 138, w: 204, h: 54, title: "03 分级并发调度池", sub: "视频4槽 / 异步20槽 / 同步2QPS / CPU", tone: "gold" },
  { id: "recovery", x: 714, y: 138, w: 204, h: 54, title: "04 持久化与断点续询", sub: "SQLite 状态机 · 重启自动恢复归档", tone: "gold" },

  // Row 3: 四类统一抽象的能力执行池
  { id: "pool_llm", x: 32, y: 244, w: 212, h: 66, title: "理解与感知池", sub: "多端点 LLM/VLM 容灾 · 音频直听 · ASR/OCR", tone: "teal" },
  { id: "pool_gen", x: 260, y: 244, w: 212, h: 66, title: "多模态生成池", sub: "视频 Ref2VA/T2VA · 多参考生图 · TTS 2.0", tone: "teal" },
  { id: "pool_mk", x: 488, y: 244, w: 212, h: 66, title: "16 项云端 MediaKit", sub: "视频7项(换脸/超分/口型) · 图像7 · 音频2", tone: "teal" },
  { id: "pool_local", x: 716, y: 244, w: 212, h: 66, title: "本地确定性引擎池", sub: "edit_runner · audio_profile · FFmpeg · YuNet", tone: "teal" },
];

const TOOLBUS_EDGES: ArchEdge[] = [
  { id: "b1", d: "M 306 70 L 334 70 M 628 70 L 656 70", tone: "gold" },
  { id: "b2", d: "M 169 96 L 169 124 L 144 124 L 144 138 M 481 96 L 481 124 L 368 124 L 368 138 M 792 96 L 792 124 L 592 124 L 592 138", tone: "gold" },
  { id: "b3", d: "M 246 165 L 266 165 M 470 165 L 490 165 M 694 165 L 714 165", tone: "gold" },
  { id: "b4", d: "M 144 192 L 144 218 L 138 218 L 138 244 M 368 192 L 368 244 M 592 192 L 592 244 M 816 192 L 816 244", tone: "teal", label: { x: 480, y: 224, text: "同一 { prepare, facts, run } 调度契约分发" } },
];

/* ==========================================================================
   视角 03：平台级商业交付与自动后制守卫（SVG 架构）
   ========================================================================== */
const PLATFORM_NODES: ArchNode[] = [
  { id: "client_collector", x: 32, y: 58, w: 204, h: 58, title: "Windows 罗盘采集器", sub: "热榜 + 商品流签名拉取 · 24h 票据", tone: "ink" },
  { id: "client_apps", x: 32, y: 146, w: 204, h: 58, title: "Web ESM + 原生小程序", sub: "零构建 SPA + 14 页小程序双端协同", tone: "gold" },
  { id: "client_lib", x: 32, y: 234, w: 204, h: 58, title: "50GB 素材库与血缘", sub: "去重归组 · 结果集 · 24h 公开分享", tone: "ink" },

  { id: "core_bus", x: 292, y: 112, w: 210, h: 120, title: "单进程模块化中枢", sub: "5 编导 + 统一工具总线 + 24 路由", tone: "gold" },

  { id: "fin_guard", x: 558, y: 58, w: 184, h: 64, title: "字幕守卫 & 分段拼接", sub: "OCR 查擦模型烧字 · 尾帧接力", tone: "teal" },
  { id: "fin_mix", x: 558, y: 144, w: 184, h: 64, title: "自动混音 & 水印复检", sub: "-14 LUFS 响度 · 闪避配乐 · 残留复检", tone: "teal" },
  { id: "fin_store", x: 558, y: 230, w: 184, h: 62, title: "SQLite + R2 冷热分层", sub: "20+ ACID 业务表 · 对象存储热备", tone: "ink" },

  { id: "biz_team", x: 774, y: 92, w: 156, h: 72, title: "个人 / 团队双账本", sub: "共享钱包 · 角色隔离 · 审计台账", tone: "gold" },
  { id: "biz_admin", x: 774, y: 192, w: 156, h: 72, title: "后台治理控制台", sub: "版本化提示词 · 工具上下架 · 记忆钉选", tone: "gold" },
];

const PLATFORM_EDGES: ArchEdge[] = [
  { id: "p1", d: "M 236 87 L 264 87 L 264 148 L 292 148 M 236 175 L 292 175 M 236 263 L 264 263 L 264 202 L 292 202", tone: "gold" },
  { id: "p2", d: "M 502 144 L 530 144 L 530 90 L 558 90 M 502 175 L 558 175 M 502 204 L 530 204 L 530 260 L 558 260", tone: "teal" },
  { id: "p3", d: "M 742 128 L 774 128 M 742 228 L 774 228", tone: "gold" },
];

const NODE_DOCS: Record<string, NodeDoc> = {
  // 编导层级节点说明
  anchor: { zone: "输入锚点层", title: "商品锚点分析 (FissionProductAnalyzer)", mechanism: "将外观/细节/上身图与模特图分角色读取，输出身份、核心卖点、必露项与不可变项。", solves: "强制人工先确认事实锚点，从源头杜绝编导凭空编造价格或功效。" },
  breakdown: { zone: "输入锚点层", title: "参考视频滑动窗口拆解", mechanism: "本地抽帧配合云端 ASR/OCR，按真实切镜边界对齐窗口交 VLM 合并产出拆解稿。", solves: "避免长视频抽帧丢节奏，完整保留爆款镜头结构与话术密度。" },
  materials: { zone: "输入锚点层", title: "素材与节点画布上下文", mechanism: "统一装配剪辑素材（≤20）或生图节点拓扑（≤30图，输入1536px/其余768px）。", solves: "让编导 Agent 看见完整空间与时间上下文，而非孤立单图。" },
  commerce: { zone: "五专职编导", title: "CommerceDirector（一键成片编导）", mechanism: "结合商品锚点与记忆简报，执行多方向提案 → Critic 淘汰 → 3 轮门禁+评审写稿。", solves: "一张商品图+一句话即可稳定产出符合电商转化节奏的成片剧本。" },
  replication: { zone: "五专职编导", title: "ReplicationDirector（爆款反推编导）", mechanism: "自主决策时长(4-120s)、语速、分段切点与擦字参考图，只把缺失关键事实弹窗给用户确认。", solves: "将人工数小时的拉片翻拍流程压缩为一次关键信息确认。" },
  editing: { zone: "五专职编导", title: "EditingAgent（对话式剪辑总监）", mechanism: "静态提示词 + 10 项剪辑 Skill 按需加载，通过 39 工具声明式修改 v2 剪辑单并维护 20 步撤销。", solves: "让自然语言剪辑具备可控预览、音画对齐校验与可回滚能力。" },
  intent: { zone: "五专职编导", title: "IntentWorker + PromptOptimizer", mechanism: "子进程沉淀结构化分镜草稿与原文绑定，作业提交时编译为底层视频引擎语法并做 2 轮校验修复。", solves: "用户改的是清晰中文分镜，底层跑的是高命中率工程提示词。" },
  imagestudio: { zone: "五专职编导", title: "ImageStudioAgent（节点生图编导）", mechanism: "解析画布连线角色，受参考图契约锁定人物/商品/服装，生成结果直接回落节点画布继续串联。", solves: "防止多轮改图时主体走样或被静默替换。" },
  propose: { zone: "编导 Harness", title: "Propose 方向提案层", mechanism: "最多生成 5 条差异化创意方向，仅借鉴记忆里的结构模式，禁止照抄来源台词。", solves: "先定方向再写细稿，避免一上来就在错误立意上浪费算力。" },
  codegate: { zone: "编导 Harness", title: "确定性代码门禁 (directorScriptErrors)", mechanism: "纯代码硬校验剧本语法、帧边界、首句≤1s、商品露出≤3.5s、实测语速预算与违禁词。", solves: "把大模型容易漏掉的硬性时间与合规指标前置拦截，零成本纠错。" },
  critic: { zone: "编导 Harness", title: "Critic 7 维评审器", mechanism: "按 7 维加权打分（方向门槛 75、剧本门槛 86），安全分≤2 直接封顶 40 并标出无依据卖点。", solves: "用独立评审角色打破“自己写自己夸”的生成幻觉。" },
  repair: { zone: "编导 Harness", title: "Repair 多轮修复与人工确认卡", mechanism: "最多 3 轮写-检-修闭环（每轮至多 2 次 JSON 自修），始终保留历史最高分版本。", solves: "防止修稿越修越差，保证输出下限稳定可控。" },
  intake: { zone: "创意记忆蒸馏", title: "30 分钟自动化记忆摄取", mechanism: "定时回收用户优质翻拍与每日最多 10 条罗盘爆款视频进入待评池。", solves: "让编导体系随电商热点持续进化，而非停留在静态模板。" },
  judge: { zone: "创意记忆蒸馏", title: "Judge 双维定级与硬拒绝", mechanism: "LLM 评 7 维工艺分，代码算保守市场分，分 A/B/C 级并硬拒医疗/违规/搬运样本。", solves: "过滤噪声与违规内容，防止脏数据污染长期记忆。" },
  distill: { zone: "创意记忆蒸馏", title: "Merge 蒸馏与半衰期衰减", mechanism: "按文件/口播去重后提炼钩子/结构/证明/权益四类模式，14d/60d 半衰期控容量上限。", solves: "记忆永不膨胀过时，每个品类只保留高价值结构规律。" },
  pacebgm: { zone: "创意记忆蒸馏", title: "品类语速基线 & 标签配乐库", mechanism: "实测各品类字/秒语速与前 3 秒字密，并沉淀最多 60 首去人声打标 BGM。", solves: "把“节奏感”从玄学变成门禁可校验的定量参数。" },

  // 统一工具调度节点说明
  agentcaller: { zone: "调用契约层", title: "5 大编导 Agent + 39 工具契约", mechanism: "所有剪辑/识别/生成动作均以统一 JSON Schema 工具暴露，10 项专业剪辑 Skill 按需懒加载。", solves: "大幅压缩系统提示词体积并提升缓存命中，同时让 Agent 跨平台串联工具。" },
  tokengw: { zone: "调用契约层", title: "Loopback Token 计量网关", mechanism: "向子进程与 Agent 颁发 127.0.0.1 临时令牌，实施单次输入/输出封顶、缓存记账与余额拦截。", solves: "彻底消除多 Agent 循环调用导致的失控账单与密钥泄漏。" },
  costcard: { zone: "调用契约层", title: "免费预览与付费确认门禁", mechanism: "剪辑助手先渲染免费推荐预览供审阅，凡触发外部付费站点工具均强制弹出费用确认卡。", solves: "把算力消耗决策权交回用户，杜绝黑箱扣费。" },
  preflight: { zone: "统一调度总线", title: "01 统一预检与报价", mechanism: "无论云端异步、云端同步还是本地引擎，执行前全部走同一 preflight 校验与实时报价。", solves: "消灭各供应商各自为政的校验逻辑，做到全工具统一口径。" },
  ledgerhold: { zone: "统一调度总线", title: "02 账务冻结与幂等保障", mechanism: "以 1e-5 元整数精度提前冻结个人或团队余额，配确定性 requestId 防止重复扣费与重放。", solves: "网络抖动或重复点击下仍保证账务零差错。" },
  pools: { zone: "统一调度总线", title: "03 分级并发调度池", mechanism: "跨进程 SQLite WAL 视频队列(4槽)、云端异步(20槽)、同步修图(2 QPS)与本地 CPU 预算池统一控流。", solves: "避免上游限流雪崩或本地渲染打满整机 CPU。" },
  recovery: { zone: "统一调度总线", title: "04 持久化与断点续询", mechanism: "所有任务状态与结果组落盘 SQLite，进程重启自动续询未完成上游作业并记录审计事实。", solves: "长耗时视频生成与渲染任务不因发布重启而丢失。" },
  pool_llm: { zone: "能力执行池", title: "理解与多模态感知池", mechanism: "多端点 OpenAI 兼容池优先故障转移 + 思考态保留 + 音频直听感知 + 云端 ASR/OCR/说话人分离。", solves: "为编导提供视觉、听觉与文本全维度感知能力。" },
  pool_gen: { zone: "能力执行池", title: "多模态视频/图像/语音生成池", mechanism: "统一 { prepare, submit, poll } 协议屏蔽多家视频/生图差异，配 36 音色 TTS 2.0 字级时间戳。", solves: "后台可随时切换底层模型档位，前端业务代码零改动。" },
  pool_mk: { zone: "能力执行池", title: "16 项云端 MediaKit 工具", mechanism: "统一收口 7 项视频(换脸/超分/插帧/擦字/切镜/口型/抠像)、7 项图像与 2 项音频工具。", solves: "既是独立工具页，也能被剪辑 Agent 直接桥接调用。" },
  pool_local: { zone: "能力执行池", title: "本地确定性媒体引擎池", mechanism: "Python OpenCV/NumPy + FFmpeg/libass 实现多轨渲染、动态水印追踪、节拍高潮分析与人脸脱敏。", solves: "把高频确定性后制留在本地 CPU 池执行，快、稳且可控。" },

  // 平台交付节点说明
  client_collector: { zone: "多端入口", title: "Windows 罗盘热点采集器", mechanism: "本地自动化拉取 4 大热榜与商品流签名视频，通过 24h 票据安全推送至工作台。", solves: "打通电商一线真实爆款数据与创意记忆的活水源头。" },
  client_apps: { zone: "多端入口", title: "Web ESM 工作台 + 原生小程序", mechanism: "零构建原生浏览器 ESM 前端与 14 页原生微信小程序共用后端 API 与 5 步成片流。", solves: "兼顾桌面精细剪辑与移动端随时拍图成片。" },
  client_lib: { zone: "资产与交付", title: "50GB 素材库与资产血缘", mechanism: "支持去重、标签分组、结果集打包、Live 混音试听、多比例重构下载与 24h 分享页。", solves: "每个成片都能追溯来源素材、脚本版本与调用账单。" },
  core_bus: { zone: "系统内核", title: "Node 24 单进程模块化单体", mechanism: "零框架原生 HTTP + 24 个领域路由模块，将 5 编导、工具总线与计费引擎收口于单进程。", solves: "部署极简、进程内事务一致，避免早期微服务复杂度陷阱。" },
  fin_guard: { zone: "后制守卫", title: "字幕守卫与分段拼接", mechanism: "视频生成后自动 OCR 检测并擦除模型自带错乱字幕，再衔接多段尾帧与声线。", solves: "解决 AI 生成视频自带乱码字幕无法商用的顽疾。" },
  fin_mix: { zone: "后制守卫", title: "自动混音与水印残留复检", mechanism: "FFmpeg/libass 统一做 -14 LUFS 响度归一化、配乐自动闪避与成片水印泄露复查。", solves: "保证交付成片达到平台投放级声画标准。" },
  fin_store: { zone: "数据底座", title: "SQLite ACID + R2 冷热分层", mechanism: "20+ 业务表嵌入式事务存储，配合 S3 兼容对象存储自动冷热驱逐与按需回源。", solves: "兼顾单机零运维与海量视频素材低成本扩展。" },
  biz_team: { zone: "商业治理", title: "个人 / 团队双账本体系", mechanism: "支持共享团队钱包、个人/团队计费一键切换与角色隔离，不泄露成员私有素材。", solves: "满足电商团队多人协作与统一财务核算需求。" },
  biz_admin: { zone: "商业治理", title: "运维与提示词版本后台", mechanism: "支持工具上下架、费率倍率、带只读契约块的版本化提示词热编辑与记忆模式钉选。", solves: "业务调优无需发版重启，同时防止误改破坏机器解析契约。" },
};

const TABS: { id: EosFocusId; code: string; label: string; tc: string; summary: string }[] = [
  {
    id: "director",
    code: "01",
    label: "编导 Agent 分层与记忆蒸馏",
    tc: "00:01",
    summary: "五个专职编导共用「出方向 → 代码规则检查 → 7 维评审 → 多轮修复」闭环，背后有每 30 分钟运行一次的爆款记忆蒸馏循环持续反哺。",
  },
  {
    id: "toolbus",
    code: "02",
    label: "统一工具调用与调度层",
    tc: "00:12",
    summary: "上层 39 个剪辑工具和令牌网关全部进入同一套调度层（算价校验 → 冻结余额防重 → 分级并发池 → 断线续询），统一驱动云端与本地全部媒体能力。",
  },
  {
    id: "platform",
    code: "03",
    label: "完整平台交付与后制守卫",
    tc: "00:24",
    summary: "从热点采集、网页和小程序双端入口，经编导与调度中枢、字幕查擦和自动混音，最终落盘到数据库、对象存储与个人/团队双账本。",
  },
];

export function EosDirectorStage({ defaultTab = "director" }: { defaultTab?: EosFocusId }) {
  const [tab, setTab] = useState<EosFocusId>(defaultTab);
  const [selectedId, setSelectedId] = useState<string>(
    defaultTab === "toolbus" ? "pools" : defaultTab === "platform" ? "core_bus" : "codegate",
  );

  const activeTab = TABS.find((t) => t.id === tab) ?? TABS[0];
  const nodes = tab === "director" ? DIRECTOR_NODES : tab === "toolbus" ? TOOLBUS_NODES : PLATFORM_NODES;
  const edges = tab === "director" ? DIRECTOR_EDGES : tab === "toolbus" ? TOOLBUS_EDGES : PLATFORM_EDGES;
  const doc = NODE_DOCS[selectedId] ?? NODE_DOCS.codegate;

  const switchTab = (next: EosFocusId) => {
    setTab(next);
    if (next === "director") setSelectedId("codegate");
    else if (next === "toolbus") setSelectedId("pools");
    else setSelectedId("core_bus");
  };

  return (
    <div className="eos-monitor">
      {/* 电影非编监视器顶栏：时间码 + REC 灯 + 架构切换 */}
      <div className="eos-mon-bar">
        <div className="eos-mon-status">
          <span className="eos-rec-dot" aria-hidden />
          <span>EOS 编导架构图</span>
          <span className="mono eos-tc">{activeTab.tc}</span>
        </div>
        <div className="eos-tabs" role="tablist" aria-label="EOS 模块架构视图切换">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={t.id === tab}
              className={`eos-tab${t.id === tab ? " is-active" : ""}`}
              onClick={() => switchTab(t.id)}
            >
              <span className="mono eos-tab-code">{t.code}</span>
              <span>{t.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 时间码刻度尺装饰条 + 一句话架构导语 */}
      <div className="eos-ruler-row">
        <p className="eos-tagline">{activeTab.summary}</p>
        <div className="eos-ruler" aria-hidden="true">
          <span>00s</span>
          <span>03s HOOK</span>
          <span>12s DEMO</span>
          <span>24s MIX</span>
          <span>CTA</span>
        </div>
      </div>

      {/* 交互式 SVG 模块架构画布 */}
      <div className="arch-canvas-scroll eos-canvas-wrap">
        <svg
          className="arch-svg eos-svg"
          viewBox="0 0 960 330"
          role="img"
          aria-label={`EOS AI 视频工作台架构图：${activeTab.label}`}
        >
          {/* 分区底框 */}
          {tab === "director" && (
            <g className="eos-zones">
              <rect x="20" y="18" width="200" height="284" rx="8" className="eos-box" />
              <text x="32" y="38" className="eos-box-label">输入 · 商品锚点与参考素材</text>

              <rect x="236" y="18" width="228" height="284" rx="8" className="eos-box is-gold" />
              <text x="248" y="38" className="eos-box-label">编导层 · 五个专职 Agent</text>

              <rect x="484" y="18" width="230" height="284" rx="8" className="eos-box is-gold" />
              <text x="498" y="38" className="eos-box-label">质检环 · 门禁与评审修复</text>

              <rect x="732" y="18" width="208" height="284" rx="8" className="eos-box is-teal" />
              <text x="744" y="38" className="eos-box-label">记忆环 · 每 30 分钟蒸馏</text>
            </g>
          )}

          {tab === "toolbus" && (
            <g className="eos-zones">
              <rect x="20" y="14" width="920" height="90" rx="8" className="eos-box" />
              <text x="34" y="32" className="eos-box-label">第一层 · 上层调用契约、39 个剪辑工具与本地令牌网关</text>

              <rect x="20" y="116" width="920" height="90" rx="8" className="eos-box is-gold" />
              <text x="926" y="131" textAnchor="end" className="eos-box-label">第二层 · 统一调度总线（同一套报价、冻结、排队与恢复逻辑）</text>

              <rect x="20" y="218" width="920" height="102" rx="8" className="eos-box is-teal" />
              <text x="926" y="235" textAnchor="end" className="eos-box-label">第三层 · 统一挂载的四类云端与本地能力池</text>
            </g>
          )}

          {tab === "platform" && (
            <g className="eos-zones">
              <rect x="20" y="22" width="228" height="284" rx="8" className="eos-box" />
              <text x="34" y="42" className="eos-box-label">入口 · 采集器与双端应用</text>

              <rect x="276" y="22" width="242" height="284" rx="8" className="eos-box is-gold" />
              <text x="292" y="42" className="eos-box-label">中枢 · 编导与统一调度</text>

              <rect x="544" y="22" width="212" height="284" rx="8" className="eos-box is-teal" />
              <text x="558" y="42" className="eos-box-label">后制 · 字幕守卫与存储</text>

              <rect x="764" y="22" width="176" height="284" rx="8" className="eos-box is-gold" />
              <text x="774" y="42" className="eos-box-label">交付 · 计费与后台治理</text>
            </g>
          )}

          {/* 脉冲连线 */}
          <g>
            {edges.map((e) => (
              <g key={e.id}>
                <path d={e.d} className={`eos-edge ${e.tone === "teal" ? "is-teal" : "is-gold"}`} />
                <path d={e.d} className={`eos-edge-pulse ${e.tone === "teal" ? "is-teal" : "is-gold"}`} />
                {e.label && (
                  <text x={e.label.x} y={e.label.y} textAnchor="middle" className="eos-edge-label">
                    {e.label.text}
                  </text>
                )}
              </g>
            ))}
          </g>

          {/* 可点击架构模块 */}
          <g>
            {nodes.map((n) => {
              const selected = selectedId === n.id;
              return (
                <g
                  key={n.id}
                  tabIndex={0}
                  role="button"
                  aria-pressed={selected}
                  aria-label={`${n.title}：${n.sub}`}
                  className={`eos-node tone-${n.tone ?? "ink"}${selected ? " is-selected" : ""}`}
                  onClick={() => setSelectedId(n.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedId(n.id);
                    }
                  }}
                >
                  <rect x={n.x} y={n.y} width={n.w} height={n.h} rx="6" className="eos-node-rect" />
                  <text x={n.x + 11} y={n.y + (n.h <= 46 ? 19 : 23)} className="eos-node-title">
                    {n.title}
                  </text>
                  <text x={n.x + 11} y={n.y + (n.h <= 46 ? 35 : 41)} className="eos-node-sub">
                    {n.sub}
                  </text>
                </g>
              );
            })}
          </g>
        </svg>
      </div>

      {/* 节点详情检视条 */}
      <div className="eos-inspector" aria-live="polite">
        <div className="eos-inspector-head">
          <span className="mono eos-inspector-zone">{doc.zone}</span>
          <strong>{doc.title}</strong>
          <span className="mono eos-hint">点击上方任意架构模块切换解读</span>
        </div>
        <dl className="eos-inspector-grid">
          <div>
            <dt className="mono">模块设计机制</dt>
            <dd>{doc.mechanism}</dd>
          </div>
          <div>
            <dt className="mono">解决的核心问题</dt>
            <dd>{doc.solves}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
