export type ProjectZone =
  | "spring-pocket"
  | "cvm"
  | "research-os"
  | "eos-studio"
  | "focus-deck"
  | "trace-qr";

export type Work = {
  slug: ProjectZone;
  code: string;
  name: string;
  eyebrow: string;
  subtitle: string;
  category: string;
  year: string;
  status: "运行中" | "已上线" | "迭代中";
  tags: string[];
  featured: boolean;
  /** 遇到什么问题（大白话，一句说清） */
  problem: string;
  /** 怎么解决的（大白话，一句说清） */
  solution: string;
  /** 3 条最关键的真实信息 */
  highlights: { label: string; value: string }[];
  demo: boolean;
};

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  read: string;
  demo: boolean;
  sections: { title: string; paragraphs: string[] }[];
};

export const site = {
  name: "Leon",
  description: "Leon 的个人网站：记录做过的产品、系统与工程笔记，长期更新。",
  status: "硕士在读 · 产品设计与工程开发",
  tagline: "做顺手的产品，也搭靠谱的系统。这里长期收录我做过的项目与笔记。",
  intro: [
    "我是 Leon，目前硕士在读。平时既做面向日常使用的小产品，也搭网络隔离、多机调度和多模态编导这类偏底层的 AI 工程系统。",
    "这个网站用来长期沉淀我做过的东西，和做项目时踩过的坑、想明白的事。项目会随着后续进展持续增加。",
  ],
  capabilities: [
    {
      code: "01",
      title: "消费级产品与界面",
      focus: "交互减法 · 视觉系统 · 完整上线",
      project: "春日口袋",
      slug: "spring-pocket" as ProjectZone,
    },
    {
      code: "02",
      title: "网络与隔离底座",
      focus: "固定出口 · 指纹隔离 · 本地/远程复用",
      project: "ClaudeVM",
      slug: "cvm" as ProjectZone,
    },
    {
      code: "03",
      title: "多设备科研总控",
      focus: "多代理分工 · 单写防冲突 · 账本可溯源",
      project: "Research OS",
      slug: "research-os" as ProjectZone,
    },
    {
      code: "04",
      title: "AI 编导与工具调度",
      focus: "编导分层 · 多模态统一调度 · 完整交付",
      project: "EOS 视频工作台",
      slug: "eos-studio" as ProjectZone,
    },
    {
      code: "05",
      title: "原生桌面与个人 AI 看板",
      focus: "0 Token 归类 · 内存硬护栏 · 风格记忆",
      project: "FocusDeck",
      slug: "focus-deck" as ProjectZone,
    },
    {
      code: "06",
      title: "企业级全栈与防伪交付",
      focus: "稳定短码 · 权限审计 · 一键迁移运维",
      project: "皮革溯源码系统",
      slug: "trace-qr" as ProjectZone,
    },
  ],
  now: [
    { title: "FocusDeck", detail: "打磨原生 macOS 悬浮看板、简历活档案与风格进化记忆" },
    { title: "EOS AI 视频工作台", detail: "打磨编导 Agent 分层与统一工具调度" },
    { title: "Research OS", detail: "完善多台服务器联动的科研总控与收据闭环" },
    { title: "春日口袋", detail: "持续优化小程序记账手感与离线识别准确度" },
  ],
  email: "",
  github: "",
};

export const works: Work[] = [
  {
    slug: "spring-pocket",
    code: "01",
    name: "春日口袋",
    eyebrow: "微信小程序 · 像素风记账本",
    subtitle: "用拍照、语音和口语省掉繁琐填表，做一本顺手、好看的日常记账小程序。",
    category: "消费产品",
    year: "2026",
    status: "已上线",
    tags: ["原生微信小程序", "像素视觉系统", "离线识别", "上线全流程"],
    featured: true,
    problem: "传统记账每花一笔都要挑分类、输金额、写备注，步骤太多，很难坚持。",
    solution: "支持发截图、说话和打一句口语，用离线识别加规则整理成待确认账单，点一下就能入账。",
    highlights: [
      { label: "端侧覆盖", value: "微信小程序 / 网页端 / 管理后台" },
      { label: "视觉主题", value: "三套像素主题一键换皮，带对比度校验" },
      { label: "交付验证", value: "115 项自动测试，完成多轮微信提审" },
    ],
    demo: false,
  },
  {
    slug: "cvm",
    code: "02",
    name: "ClaudeVM",
    eyebrow: "开发工具 · 网络与执行隔离",
    subtitle: "把 Claude 关进可控的 Linux 虚拟机里，同时无缝调用本机和多台远端服务器干活。",
    category: "系统与网络",
    year: "2026",
    status: "运行中",
    tags: ["网络隔离", "硬件指纹", "本地复用", "多台远端并发"],
    featured: true,
    problem: "代理环境一乱就容易串号或出口漂移；全放进虚拟机里跑，又没法直接用本机和远端服务器的环境。",
    solution: "把网络出口和设备指纹锁死在虚拟机内，再通过独立串口通道，把命令和文件无缝接到本机和多台远端。",
    highlights: [
      { label: "网络底线", value: "代理断了就断网，绝不悄悄走本机直连" },
      { label: "切换成本", value: "单台虚拟机免重启并发连本机 + 多远端" },
      { label: "核心实现", value: "Go 控制端 + QEMU + gVisor 网闸" },
    ],
    demo: false,
  },
  {
    slug: "research-os",
    code: "03",
    name: "Research OS",
    eyebrow: "科研工具 · 多设备总控",
    subtitle: "用一台电脑统筹多台 GPU 服务器和多个 AI 代理，让长周期实验可追踪、不打架。",
    category: "多 Agent 科研",
    year: "2026",
    status: "运行中",
    tags: ["多代理分工", "单写锁", "实验账本", "本地知识库"],
    featured: true,
    problem: "多台服务器一起跑实验时，AI 会话关掉就忘上下文，多代理并发改文件会互相覆盖，跑崩了也很难复盘。",
    solution: "把规划、评审、写代码和盯进度拆成不同角色，远端加单写锁与资源封顶，每次运行都落盘可核对的收据。",
    highlights: [
      { label: "设备协同", value: "本地总控统筹多台异构 GPU 服务器" },
      { label: "防错机制", value: "单写锁 + 定时巡逻 + 高危命令拦截" },
      { label: "知识沉淀", value: "513 篇本地论文/源码库 + 双层实验账本" },
    ],
    demo: false,
  },
  {
    slug: "eos-studio",
    code: "04",
    name: "EOS 视频工作台",
    eyebrow: "AI 平台 · 电商广告编导与剪辑",
    subtitle: "面向电商广告的素材生产与剪辑一体化平台，核心是分层编导 Agent 和统一工具调度。",
    category: "AI 编导平台",
    year: "2026",
    status: "迭代中",
    tags: ["编导 Agent 分层", "统一工具调度", "多模态编排", "平台级交付"],
    featured: true,
    problem: "做一条电商广告要辗转找爆款、写脚本、生图、生视频和剪辑多个工具，成片质量不稳，费用也不透明。",
    solution: "用五个专职编导配合规则门禁与记忆蒸馏控质量，把云端多模态接口和本地剪辑引擎收口成同一套调度层。",
    highlights: [
      { label: "编导架构", value: "5 个专职编导 + 规则门禁与记忆蒸馏" },
      { label: "工具调度", value: "39 个剪辑工具 + 20 项媒体能力统一调度" },
      { label: "完整交付", value: "网页端 + 小程序 + 团队计费与素材管理" },
    ],
    demo: false,
  },
  {
    slug: "focus-deck",
    code: "05",
    name: "FocusDeck",
    eyebrow: "macOS 原生桌面 · 个人 AI 悬浮看板",
    subtitle: "零 Token 日常运行、内存压在 35 MB 以内的原生灵动岛看板，把项目归类、周报、简历维护与组会 PPT 收进桌面一角。",
    category: "原生桌面工具",
    year: "2026",
    status: "运行中",
    tags: ["SwiftUI + AppKit", "0 Token 归类", "内存护栏", "四合一工作台"],
    featured: true,
    problem: "同时推进多个科研与工程项目时，不同 AI 工具的会话目录杂乱难追踪，每周写周报、改简历和攒组会材料反复翻记录，Electron 桌面工具又吃内存。",
    solution: "用原生 SwiftUI 灵动岛悬浮球加零依赖 Python 无状态 CLI，以 Obsidian 为唯一项目主目录只读归类活动信号，再按需拉起周报、简历与 PPT 引擎并沉淀风格记忆。",
    highlights: [
      { label: "资源硬约束", value: "日常 0 Token · 前端 18–35 MB · 后端 0 MB 常驻" },
      { label: "四合一引擎", value: "项目看板 / 自动周报 / 简历维护 / 组会 PPT" },
      { label: "工程规模", value: "2.1 万行原生 Swift + 标准库 Python · 19 组单测" },
    ],
    demo: false,
  },
  {
    slug: "trace-qr",
    code: "06",
    name: "皮革溯源码系统",
    eyebrow: "全栈 Web · 客户防伪扫码与运营后台",
    subtitle: "面向实体商品的一物一码溯源系统，支持修改资料与密码而不必重印二维码，兼顾移动端体验与后台审计。",
    category: "全栈交付",
    year: "2026",
    status: "已上线",
    tags: ["Flask + SQLite", "稳定短码防重印", "移动端三栏", "审计与迁移"],
    featured: true,
    problem: "传统商品防伪页一旦要更新商品参数、换访问口令或补图，已印刷出去的二维码往往跟着失效；后台也常缺富文本防注入与操作审计。",
    solution: "把印刷短码与商品内容解耦，编辑资料、多图或密码哈希后原码永久有效；扫码页按单/多图自适应并做富文本白名单清洗，另配全量审计日志与一键打包迁移。",
    highlights: [
      { label: "码与数据解耦", value: "1–5 图 + 10 组自定义字段，修改后原码永久有效" },
      { label: "安全与审计", value: "密码单向哈希不回显 + bleach 防 XSS + 全量日志" },
      { label: "交付与验证", value: "30 项后端集成测试 + 独立免数据双样例演示" },
    ],
    demo: false,
  },
];

export const ALL = "全部";

export const categories = [ALL, ...new Set(works.map((w) => w.category))];

export const featuredWorks = works.filter((w) => w.featured);

export function filterWorks(category: string): Work[] {
  return category === ALL ? works : works.filter((work) => work.category === category);
}

export const articles: Article[] = [
  {
    slug: "light-action-bookkeeping",
    title: "为什么不用大模型，也要做一个“像 AI 一样”的记账入口",
    excerpt: "做春日口袋时的取舍：怎么用离线识图、语音和规则核对，把记账动作压到最少。",
    category: "产品思考",
    date: "2026.11.18",
    read: "3 分钟",
    demo: false,
    sections: [
      {
        title: "真正劝退用户的不是算账，是每次都要填表",
        paragraphs: [
          "大多数人坚持不了记账，不是因为不想管钱，而是买完一杯咖啡还要解锁手机、选分类、敲金额、写备注。动作一旦超过三步，很快就不想记了。",
          "所以我们把记账入口做成了一个底部灵动岛：发一张支付截图、按住说一句话，或者随手打一句口语，就能一次拆出好几笔待确认账单。",
        ],
      },
      {
        title: "账本容不得乱编，离线规则比黑盒更踏实",
        paragraphs: [
          "记账最怕金额认错、把退款或失败交易当成支出。这个功能背后并没有接云端大模型，而是串联了本地离线识图、离线语音转文字、中文金额和日期解析，以及按商户记住习惯的规则层。",
          "遇到看不准收支方向或疑似重复的条目，系统不会偷偷入账，而是标出橙色提示并给出点一下就能解决的选项——既省事又稳妥，也顺手把自然对话式的记账习惯铺了出来。",
        ],
      },
    ],
  },
  {
    slug: "decouple-identity-from-compute",
    title: "把代理的“身份”和干活的“机器”拆开",
    excerpt: "做 ClaudeVM 时为什么要把网络切分成四个平面，让一台虚拟机同时操控本机和远端服务器。",
    category: "系统设计",
    date: "2026.11.15",
    read: "4 分钟",
    demo: false,
    sections: [
      {
        title: "直接在本机跑和全放进虚拟机，各有各的别扭",
        paragraphs: [
          "直接在本机用 AI 编码工具，代理切换、系统环境变量和项目配置经常互相打架；全搬进虚拟机里跑，又要重装整套开发环境，连远端服务器还得折腾文件同步。",
        ],
      },
      {
        title: "把流量分成四条互不干扰的路",
        paragraphs: [
          "ClaudeVM 的思路很简单：让虚拟机专门负责干净的账号、硬件信息和唯一代理出口，代理一旦断了就直接断网，绝不悄悄走本机网络。",
          "真正执行命令的时候，不走这套代理，而是通过串口多路复用桥接到本机或直连远端服务器；看远端代码则走白名单直连挂载。结果就是换机器干活完全不用重启，也不影响外网出口的稳定性。",
        ],
      },
    ],
  },
  {
    slug: "director-harness-and-tool-bus",
    title: "做 AI 电商视频平台，为什么重点在编导分层和统一调度",
    excerpt: "把几十个生图、生视频和剪辑工具收口成一套调度逻辑，比单纯多接几个模型重要得多。",
    category: "工程架构",
    date: "2026.11.20",
    read: "4 分钟",
    demo: false,
    sections: [
      {
        title: "写好一条带货脚本，靠的不是一次提问",
        paragraphs: [
          "电商短片对开头抓人时间、商品何时露出、语速快慢和违规词都有硬要求。在 EOS 里，我们把编导拆成明确的分工和检查环：先确认商品卖点，再参考沉淀下来的爆款结构出方向，写完后先过一遍代码规则检查，再由评审打分修复。",
        ],
      },
      {
        title: "所有工具本质上是一整类调度问题",
        paragraphs: [
          "不管是云端异步视频生成、同步修图，还是本地 FFmpeg 多轨渲染和水印追踪，进到平台里都走同一套流程：先算价校验、冻结余额、防重复提交、按并发槽位排队、记状态方便重启恢复。",
          "有了这层统一调度，上层剪辑 Agent 只需要按统一格式发出调用指令，不需要关心底层到底是哪家接口还是本地脚本。",
        ],
      },
    ],
  },
];

export const hasDemoContent = works.some((w) => w.demo) || articles.some((a) => a.demo);

/** 列表中的前一项和后一项，不循环。 */
export function neighbors<T>(list: T[], item: T): { prev?: T; next?: T } {
  const i = list.indexOf(item);
  return { prev: list[i - 1], next: list[i + 1] };
}
