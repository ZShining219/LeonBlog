/**
 * 各项目的结构化展示数据（供首页展开舞台与详情页共用）。
 * 保持表述自然直白、模块职责明确，不包含任何外链、域名、IP 或敏感标识。
 */

export interface FlowStep {
  step: string;
  title: string;
  detail: string;
}

export interface ModuleItem {
  id: string;
  layer: string;
  name: string;
  role: string;
  solves: string;
  tech: string;
}

/* ==========================================================================
   01 · 春日口袋（微信小程序 / 记账本）
   ========================================================================== */
export const springPocketData = {
  themes: [
    {
      id: "spring",
      name: "春日蛙蛙",
      screen: "/showcase/spring-pocket/theme-spring.webp",
      accent: "#4f7a3c",
      bg: "#eef3df",
      dot: ["#4f7a3c", "#e2ecc9", "#e39a6c"] as [string, string, string],
      mood: "晴日草地 · 随天气换装",
    },
    {
      id: "penguin",
      name: "企鹅晴空",
      screen: "/showcase/spring-pocket/theme-penguin.webp",
      accent: "#2f6f8c",
      bg: "#e6eff3",
      dot: ["#2f6f8c", "#d9eaf0", "#f0a55a"] as [string, string, string],
      mood: "海湾晴雪 · 清爽蓝灰",
    },
    {
      id: "peach",
      name: "桃桃日落",
      screen: "/showcase/spring-pocket/theme-peach.webp",
      accent: "#a8553f",
      bg: "#f6ebe1",
      dot: ["#a8553f", "#f5e0d2", "#7f9a52"] as [string, string, string],
      mood: "暖桃黄昏 · 柔暖手账感",
    },
  ],
  screens: [
    {
      id: "home",
      label: "首页",
      caption: "实时日夜天空、天气装扮，以及一眼看清“本月还能花”的翻面卡",
      src: "/showcase/spring-pocket/theme-spring.webp",
    },
    {
      id: "ai",
      label: "快速记账",
      caption: "底部灵动岛整合语音、拍照和文字，拿不准的条目用橙色提示一键点选",
      src: "/showcase/spring-pocket/ai-review.webp",
    },
    {
      id: "entry",
      label: "手动键盘",
      caption: "内置数字键盘，不用弹出系统输入法，单手就能快速记完",
      src: "/showcase/spring-pocket/mini-entry.webp",
    },
    {
      id: "stats",
      label: "统计页",
      caption: "像素环形占比图和每日余额走势，花到哪儿一目了然",
      src: "/showcase/spring-pocket/stats-donut.webp",
    },
  ],
  quickCaptureModes: [
    {
      id: "image",
      label: "发截图 / 拍小票",
      badge: "离线识图 · PP-OCRv6",
      inputTitle: "上传付款截图或账单列表截图",
      inputMock: "微信支付凭证 · 实付 ¥38.00 · 小区门口那家",
      pipeline: ["图片压缩到 1600px", "本地识别文字和位置框", "按版面拆行并核对日小计", "结合历史记录补全分类"],
      result: [
        { merchant: "小区门口那家", amount: "-38.00", category: "餐饮", flag: "分类拿不准", chips: ["餐饮", "购物", "日用"] },
      ],
      screen: "/showcase/spring-pocket/ai-camera.webp",
    },
    {
      id: "voice",
      label: "按住说一句",
      badge: "离线语音 · SenseVoice",
      inputTitle: "直接口述消费，自动转成文字再拆账单",
      inputMock: "“早餐十二块，刚坐地铁三块五”",
      pipeline: ["录制语音上传", "转码为 16kHz 音频", "离线语音模型转文字", "按中文数字和日期拆成多笔"],
      result: [
        { merchant: "早餐", amount: "-12.00", category: "餐饮", flag: "直接可入账", chips: [] },
        { merchant: "地铁", amount: "-3.50", category: "交通", flag: "直接可入账", chips: [] },
      ],
      screen: "/showcase/spring-pocket/ai-voice.webp",
    },
    {
      id: "text",
      label: "一句话多笔",
      badge: "规则解析 + 习惯记忆",
      inputTitle: "随手打一句口语，一次拆出多笔并拦住异常",
      inputMock: "“瑞幸咖啡18元，小区门口那家38元，微信转账给房东3000元”",
      pipeline: ["拆分子句并补全日期", "提取金额、账户和收支方向", "拦截重复记录与异常转账", "拿不准的地方给出一键选项"],
      result: [
        { merchant: "瑞幸咖啡", amount: "-18.00", category: "餐饮", flag: "记住过习惯", chips: [] },
        { merchant: "转账给房东", amount: "3000.00", category: "其他", flag: "收支待确认", chips: ["花出去", "收进来"] },
      ],
      screen: "/showcase/spring-pocket/ai-review.webp",
    },
  ],
  conceptPillars: [
    {
      tag: "为什么改",
      title: "传统记账操作太繁琐",
      detail: "每花一笔都要挑分类、敲数字、填备注，步骤一多就容易断更。",
    },
    {
      tag: "实际怎么做",
      title: "用图片、语音和口语省掉填表",
      detail: "底层其实是离线识图、离线语音和规则解析，不是盲目接大模型，既快又稳。",
    },
    {
      tag: "设计想法",
      title: "先打开自然的 AI 交互窗口",
      detail: "先把动作门槛降到“发素材 → 点一下确认”，让用户自然适应对话式交互。",
    },
  ],
  lifecycle: [
    { step: "01", title: "需求与像素规范", detail: "敲定 12px 像素字体、10 个配色变量一键换皮，以及文字对比度校验" },
    { step: "02", title: "三端共用核心逻辑", detail: "原生微信小程序、网页版和管理后台共用一套账单解析与统计代码" },
    { step: "03", title: "后端与离线识别", detail: "Node + SQLite 按“分”存金额，自部署本地识图和语音服务保护隐私" },
    { step: "04", title: "测试与全量体检", detail: "跑通 115 项自动测试，逐个排查 65 个按钮和 102 个事件并修掉 6 个数据隐患" },
    { step: "05", title: "部署与微信上线", detail: "配置 HTTPS 与数据库热备，走完微信登录态适配、域名排查和多版本提审" },
  ] as FlowStep[],
  gallery: [
    { src: "/showcase/spring-pocket/theme-spring.webp", title: "首页 · 春日蛙蛙", caption: "随日夜和天气变化的庭院场景，突出本月还能花" },
    { src: "/showcase/spring-pocket/theme-penguin.webp", title: "换皮 · 企鹅晴空", caption: "同一套页面结构，换一组配色和角色就能整套变风格" },
    { src: "/showcase/spring-pocket/theme-peach.webp", title: "换皮 · 桃桃日落", caption: "管理后台可以随时配置并发布新主题" },
    { src: "/showcase/spring-pocket/ai-review.webp", title: "快速记账 · 核对卡", caption: "一句话拆出多笔，有疑问的地方点选项就能改好" },
    { src: "/showcase/spring-pocket/stats-trend.webp", title: "统计 · 余额走势", caption: "像素折线对比每日平均花销，看清预算节奏" },
    { src: "/showcase/spring-pocket/mini-checkin.webp", title: "我的 · 每日打卡", caption: "用轻量的连续打卡和今日小签陪伴记账" },
  ],
};

/* ==========================================================================
   02 · ClaudeVM (CVM)（可控网络链路与本地/远端执行）
   ========================================================================== */
export type CvmModeId = "egress" | "local" | "remote";

export const cvmData = {
  modes: [
    {
      id: "egress" as CvmModeId,
      label: "Claude 出口链路",
      badge: "断代理即断网",
      summary: "虚拟机里的对外请求只能走指定代理链路，中间设防火墙和用户态网闸双层把关，代理失效就断网，绝不悄悄回退到本机网络。",
      activeNodes: ["claude", "singbox", "nftables", "netgate", "proxy", "api"],
      activeEdges: ["e-tun", "e-nft", "e-eth", "e-up", "e-api"],
    },
    {
      id: "local" as CvmModeId,
      label: "本地执行模式",
      badge: "直接用本机环境",
      summary: "Claude 留在虚拟机里保持干净状态，敲下的命令通过串口通道直接发到 Mac 或 Windows 本机执行，代码目录零拷贝互通。",
      activeNodes: ["claude", "hostmux", "bridge", "localexec", "sharefs"],
      activeEdges: ["e-mux", "e-serial", "e-local", "e-share"],
    },
    {
      id: "remote" as CvmModeId,
      label: "远端服务器模式",
      badge: "免重启连多台",
      summary: "账号和外网出口纹丝不动，命令经宿主机直连 SSH 发往远端服务器，代码目录通过白名单直连端口挂载进来，读写快且不占代理。",
      activeNodes: ["claude", "hostmux", "bridge", "hostlink", "remoteexec", "netgate", "sshfs"],
      activeEdges: ["e-mux", "e-serial", "e-link", "e-sshfs", "e-direct"],
    },
  ],
  nodeDetails: {
    claude: {
      title: "虚拟机里的 Claude Code",
      zone: "Linux 虚拟机内",
      role: "启动前清空所有代理、时区和第三方接口环境变量，只读取虚拟机自己的配置。",
      solves: "防止本机环境或某个项目的配置文件不小心串改登录态和请求路线。",
    },
    singbox: {
      title: "sing-box 虚拟网卡",
      zone: "虚拟机内 · 专用低权账号",
      role: "接管虚拟机内所有外网流量，强制走加密 DNS 且只走 IPv4。",
      solves: "避免本地 DNS 泄露或 IPv6 绕路，代理账号只放内存不写进硬盘。",
    },
    nftables: {
      title: "nftables 防火墙",
      zone: "虚拟机内核层",
      role: "默认全拦，只放行 sing-box 发往网闸的代理口，以及远端挂载用的白名单口。",
      solves: "就算虚拟机里开了 root 权限，也发不出去计划之外的网络包。",
    },
    netgate: {
      title: "pcvm-netgate 网闸",
      zone: "宿主机 · 用户态协议栈",
      role: "直接对接虚拟网卡，只开代理转发口和远端白名单口，彻底去掉 UDP、IPv6 和默认路由。",
      solves: "替代传统虚拟机 NAT，网闸一停虚拟机就彻底离线，保证网络边界可控。",
    },
    proxy: {
      title: "本机代理链 / 上游代理",
      zone: "外网出口",
      role: "支持对接本机已有代理或直连指定上游，开机前后都会检查出口地区和时区是否对得上。",
      solves: "避免代理换节点导致时区漂移，发现异常直接拦住启动。",
    },
    api: {
      title: "外部看到的稳定环境",
      zone: "目标接口视角",
      role: "每次连接看到的都是固定的硬件型号、系统指纹、时区和出口线路。",
      solves: "不管你在本机开发还是切去远端服务器，外网侧的会话环境始终稳定一致。",
    },
    hostmux: {
      title: "命令拦截与串口复用",
      zone: "虚拟机内 · 64 通道",
      role: "接管 Claude 的 Bash 调用，按项目编号打包成多路复用数据，经串口发给宿主机。",
      solves: "认不出的命令直接报错退出，绝不会悄悄在虚拟机里跑错地方。",
    },
    bridge: {
      title: "宿主机路由桥",
      zone: "宿主机 · 热更新路由",
      role: "从串口收包，按实时读取的路由表把命令分别送给本机执行器或远端隧道。",
      solves: "新增或切换远端服务器不用重启虚拟机，多个项目可以同时跑在不同机器上。",
    },
    localexec: {
      title: "本机执行器",
      zone: "Mac / Windows 本机",
      role: "直接调用你电脑上装好的 Node、Python、Git 和编译工具，结束时自动清理子进程。",
      solves: "不用在虚拟机里把所有开发工具重装一遍。",
    },
    sharefs: {
      title: "本地目录共享与权限对齐",
      zone: "本机 ↔ 虚拟机",
      role: "Mac 上自动对齐读写用户权限并支持运行中热挂载；敏感密钥目录（如 .ssh）全部做空遮蔽。",
      solves: "改代码像在本地一样顺手，同时避免把宿主机私钥暴露给虚拟机。",
    },
    hostlink: {
      title: "远端直连 SSH 隧道",
      zone: "宿主机网卡直连",
      role: "绕开代理直连远端服务器，自动部署远端执行器并使用仅限端口转发的受限密钥。",
      solves: "跑编译、拉大文件走直连不挤占代理带宽，自带心跳断线重连。",
    },
    remoteexec: {
      title: "远端 Linux 执行器",
      zone: "远端服务器",
      role: "只监听远端本地回环端口，接收多路复用的会话指令并在远端执行。",
      solves: "让同一套工作台并发操作多台远端 GPU 或开发机。",
    },
    sshfs: {
      title: "远端目录直连挂载",
      zone: "网闸 1083 白名单口",
      role: "用一次性 SFTP 密钥通过白名单口直连挂载远端项目目录，挂不上就自动退回纯命令行模式。",
      solves: "读代码比绕代理快几十倍，且不会影响 Claude 的外网出口。",
    },
  } as Record<string, { title: string; zone: string; role: string; solves: string }>,
  fourPlanes: [
    { plane: "平面 1", name: "对外业务出口", path: "虚拟网卡 → sing-box → 防火墙 → 网闸 1080 → 指定代理", guarantee: "代理断了即离线，没有 UDP、IPv6 或静默直连回退" },
    { plane: "平面 2", name: "带外管理通道", path: "串口 / VSOCK → 内部 SSH", guarantee: "不走 IP 网络，专门承载网页终端、桌面画面、剪贴板和本地预览转发" },
    { plane: "平面 3", name: "命令执行通道", path: "命令拦截 → 串口复用 → 路由桥 → 本机 / 远端服务器", guarantee: "最多 64 路并发，按项目热切换目标机器，不用重启虚拟机" },
    { plane: "平面 4", name: "远端文件通道", path: "SSHFS → 网闸 1083 白名单 → 远端 SFTP", guarantee: "只放行已登记的远端机器 IP，高吞吐读代码且不绕代理" },
  ],
  fingerprintShields: [
    { title: "按地区固化的硬件信息", detail: "创建虚拟机时就固定好主板、序列号、网卡 MAC、主机名和对应地区时区。" },
    { title: "断 UDP 后的硬件时钟校准", detail: "禁用常规对时协议后，定时从硬件 RTC 校准时间，避免电脑休眠导致虚拟机时间停住。" },
    { title: "启动前清理环境变量", detail: "启动 Claude 前删掉所有可能干扰路由的代理与接口变量，强制走虚拟机独立登录态。" },
    { title: "开机前校验出口地区", detail: "启动前后都会检测代理出口位置，一旦发现地区漂移就直接暂停，等人工确认后再放行。" },
  ],
  modules: [
    { id: "m1", layer: "桌面控制", name: "工作台与状态面板", role: "Go 后端配原生桌面壳，内置网页终端、远程桌面、剪贴板和只读配额查看", solves: "在一个界面里管完开机、切项目、看用量和停会话", tech: "Go · Swift · WebView2" },
    { id: "m2", layer: "镜像管理", name: "分层磁盘与打包迁移", role: "系统盘每次重启还原干净，用户目录单独存盘，支持带校验的一键导出导入", solves: "既保证系统干净不乱，又完整留住登录态和历史记录", tech: "QEMU · QCOW2 · ZIP64" },
    { id: "m3", layer: "网络边界", name: "用户态网闸与防火墙", role: "gVisor 网闸配合虚拟机内防火墙与虚拟网卡，把出口收敛到唯一通路", solves: "杜绝后台进程偷偷走本机网络或泄露 DNS", tech: "gVisor · sing-box · nftables" },
    { id: "m4", layer: "跨机执行", name: "串口多路复用桥", role: "把命令请求通过串口路由到本机执行器或多台远端服务器", solves: "不用重复装环境，一台虚拟机就能同时驱动本机和远端", tech: "Serial Mux · SSH" },
    { id: "m5", layer: "文件互通", name: "目录映射与热挂载", role: "自动对齐 Mac 读写权限、支持运行中挂新目录，并遮蔽本机私钥路径", solves: "文件读写自然顺手，同时守住敏感目录不被误读", tech: "virtio-9p · bindfs · SSHFS" },
    { id: "m6", layer: "安全说明", name: "透明的边界约定", role: "明确区分虚拟机内流量管控与本机/远端命令的实际权限边界", solves: "不把本机执行包装成假沙箱，风险边界清晰可查", tech: "Security Spec" },
  ] as ModuleItem[],
};

/* ==========================================================================
   03 · Research OS（多设备多 Agent 科研总控）
   ========================================================================== */
export type ResearchModeId = "hierarchy" | "overnight" | "governance";

export const researchOsData = {
  modes: [
    {
      id: "hierarchy" as ResearchModeId,
      label: "多角色分工协作",
      badge: "控制与算力分开",
      summary: "本地总控负责理解意图和派活，科学负责人专门看数据定方向，远端只留一个写代码通道，盯盘和巡逻角色只读不越权。",
      activeNodes: ["human", "orchestrator", "director", "ops", "watcher", "agentbus", "gpuA", "gpuB"],
      activeEdges: ["r-ho", "r-od", "r-oo", "r-ow", "r-bus", "r-ga", "r-gb"],
    },
    {
      id: "overnight" as ResearchModeId,
      label: "过夜自动跑实验",
      badge: "单写锁 + 收据链",
      summary: "远端工作区加排他锁，托管脚本自动绑核、限内存、设超时并写下每步结果文件；即使半夜遇到接口限流也能续跑不重跑。",
      activeNodes: ["director", "ops", "watcher", "supervisor", "gpuB", "ledger"],
      activeEdges: ["r-od", "r-oo", "r-sup", "r-gb", "r-rec"],
    },
    {
      id: "governance" as ResearchModeId,
      label: "防误操作与知识库",
      badge: "定时巡逻 + 本地检索",
      summary: "定时扫描本机和远端有没有高危删除命令，实验数据记入双层账本，论文和源码全部存在本地带校验的检索库里，查结论有据可依。",
      activeNodes: ["orchestrator", "sentinel", "kb", "ledger", "gpuA", "gpuB"],
      activeEdges: ["r-sen", "r-kb", "r-rec", "r-ga", "r-gb"],
    },
  ],
  nodeDetails: {
    human: {
      title: "研究者本人",
      zone: "最终拍板",
      role: "耗时或有风险的操作先看确认卡再放行；多个模型结论不一致时会单独标出分歧。",
      solves: "避免 AI 擅自替人删数据、重跑长实验或掩盖坏结果。",
    },
    orchestrator: {
      title: "本地总控中枢",
      zone: "Mac 本地",
      role: "维护全局进度、事件日志和任务派发，但不越权代替科学评审下结论。",
      solves: "新开会话十分钟内就能接上全部现场，不再因为关窗口失忆。",
    },
    director: {
      title: "科学负责人角色",
      zone: "高推理模型 + 领域技能",
      role: "直接读原始实验结果文件，写实验设计、做复盘、决定下一步怎么改方法。",
      solves: "把“代码能不能跑通”和“方法到底有没有效”分开看。",
    },
    ops: {
      title: "单写工程代理",
      zone: "独占远端写权限",
      role: "正式交接后独占远端目录的修改权，其他协作通道一律降为只读。",
      solves: "根治多个代理同时改一份代码、互相覆盖实验产物的问题。",
    },
    watcher: {
      title: "只读进度监视器",
      zone: "轻量模型 · 只看不改",
      role: "只负责盯远端进程是否活着、有没有退出收据，严禁参与修改和决策。",
      solves: "低成本守夜，不浪费主对话上下文。",
    },
    sentinel: {
      title: "安全巡逻哨兵",
      zone: "每 30–45 分钟自动巡检",
      role: "扫描本机和远端终端历史与进程，拦截高危命令，合代码前查软链并做增量快照。",
      solves: "把误删实验目录、覆盖历史结果的事故挡在发生之前。",
    },
    agentbus: {
      title: "跨机文件信箱与自愈网络",
      zone: "SSH 自动重连",
      role: "按“投递→执行→回传”文件夹派发任务，统一返回五段式报告，跳板机断线会自动等待重试。",
      solves: "在不稳定的内网跳板机环境下也能稳稳派活、不丢结果。",
    },
    supervisor: {
      title: "单槽实验托管脚本",
      zone: "文件锁 + 资源封顶",
      role: "启动前抢独占锁、绑 CPU 核、限制内存与最长耗时，结束时写下四份不可变状态文件。",
      solves: "防止多组实验抢爆机器，每次跑完都有完整凭证可回查。",
    },
    gpuA: {
      title: "远端 GPU 节点 A",
      zone: "单卡仿真节点",
      role: "跑独立仿真实验线和分析工蜂，机器上原有历史会话严格只读不动。",
      solves: "新旧任务互不干扰。",
    },
    gpuB: {
      title: "远端 GPU 节点 B",
      zone: "多卡 + 容器隔离",
      role: "宿主机和隔离容器分层跑多组并行实验与过夜自动化队列。",
      solves: "把重算力任务和日常调试环境干净隔开。",
    },
    kb: {
      title: "本地专家知识库",
      zone: "513 篇文档 · 纯词法检索",
      role: "收录论文物理页块、固定版本源码片段和经验规则，不用向量模型，靠哈希校验防索引过期。",
      solves: "引用能精确到哪篇论文第几页、哪段源码第几行，不靠猜。",
    },
    ledger: {
      title: "双层实验账本与文档归档",
      zone: "机器账本 + 人工总览",
      role: "每次运行记录编号、配置、代码提交和环境，并定期同步到在线文档存档。",
      solves: "聊天记录会过期，仓库里的账本永远查得到。",
    },
  } as Record<string, { title: string; zone: string; role: string; solves: string }>,
  governancePipeline: [
    { step: "01 设计", title: "冻结实验方案", detail: "先写清配置、代码版本和对照基线，再动代码" },
    { step: "02 冒烟", title: "小步试跑预检", detail: "确认独占锁、核数、内存和输出目录没冲突" },
    { step: "03 托管", title: "受控执行与盯盘", detail: "托管脚本盯超时，巡逻哨兵防高危操作" },
    { step: "04 收据", title: "原始结果落盘", detail: "自动记录分配、启动、阶段和退出四份凭证" },
    { step: "05 复盘", title: "评审并记入账本", detail: "核对无误后写入追加式账本并同步归档" },
  ] as FlowStep[],
  modules: [
    { id: "r1", layer: "角色分工", name: "五种权限分开", role: "总控、科学评审、单写工程、短期子任务和只读盯盘各干各的事", solves: "避免一个会话既改代码又自己打分，防止上下文越跑越偏", tech: "Role Split · Single Lock" },
    { id: "r2", layer: "跨机通信", name: "文件信箱与断线重连", role: "用目录状态流转派发跨机任务，回传固定结构报告，跳板机断了自动重连", solves: "弱网环境下长任务不中断、结果不丢失", tech: "SSH · File Mailbox" },
    { id: "r3", layer: "运行护栏", name: "托管封顶与安全巡逻", role: "排他锁、绑核限内存、高危命令扫描、防误提交软链以及硬链增量备份", solves: "过夜无人值守跑批次也不会把机器或历史数据搞崩", tech: "flock · rlimit · rsync" },
    { id: "r4", layer: "证据沉淀", name: "双层账本与本地专家库", role: "追加式运行账本配合 513 篇带哈希校验的本地论文/代码索引", solves: "所有实验结论都能回溯到原始运行文件和出处", tech: "BM25 · SQLite · Ledger" },
  ] as ModuleItem[],
};

/* ==========================================================================
   04 · EOS 视频工作台（重点：编导 Agent 层级 + 统一工具调度）
   ========================================================================== */
export type EosFocusId = "director" | "toolbus" | "platform";

export const eosData = {
  platformPipeline: [
    { step: "01 采集", title: "热点与素材进来", detail: "桌面采集器同步电商热榜，素材库自动去重归档" },
    { step: "02 编导", title: "五个编导分工写稿", detail: "结合沉淀的爆款记忆，过规则门禁和评审修复" },
    { step: "03 调度", title: "一套总线调全部工具", detail: "统一报价、冻结余额、排队执行和断线续询" },
    { step: "04 后制", title: "成片自动体检混音", detail: "查擦多余字幕、对齐配音、统一响度和闪避配乐" },
    { step: "05 交付", title: "多端使用与团队算账", detail: "网页和小程序双端可用，支持团队钱包和公开分享" },
  ] as FlowStep[],
  platformSpecs: [
    { label: "整体形态", value: "Node 24 单进程模块化服务 + 零构建网页端 + 14 页原生微信小程序" },
    { label: "数据与存储", value: "内置 SQLite 事务库（20+ 业务表）+ 本地磁盘与对象存储冷热分层" },
    { label: "团队与后台", value: "个人/团队双账本切换、版本化提示词编辑、工具上下架与全流程审计" },
  ],
};
