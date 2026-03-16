/*
 * Design: Three-layer model section
 * Color scheme: Emerald (表层) → Blue (中层) → Amber (深层)
 * Layout: One ContentSection wrapping everything
 *   Left 1/3 = three layer cards (clickable, switch right panel)
 *   Right 2/3 = Detail panel (Surface / Middle / Deep layer detail)
 */
import { useState } from "react";
import { Layers, AlertTriangle, Eye, Target, Building2, Cog, Heart, ChevronRight, AlertCircle, CheckCircle2, XCircle, ArrowRight, FileText, Users, Settings, Shield, BarChart3, RefreshCw, Zap } from "lucide-react";
import SectionHeader from "../SectionHeader";
import ContentSection from "../ContentSection";
import { useScrollReveal } from "@/hooks/useScrollReveal";

/* ── Data ── */
const misconceptions = [
  <>以为画了<span className="text-amber-600 font-semibold">架构图</span>，就等于组织建立了</>,
  <>以为<span className="text-amber-600 font-semibold">制度和流程</span>写出来，组织就会自动运转</>,
  <>以为<span className="text-amber-600 font-semibold">文化</span>只是口号、标语，不影响经营结果</>,
];

const realStates = [
  { depth: "表面", color: "text-emerald-700", bgColor: "bg-emerald-50 border-emerald-200", text: "部门齐全、岗位清晰、汇报关系也有" },
  { depth: "往里", color: "text-blue-700", bgColor: "bg-blue-50 border-blue-200", text: "跨部门协作靠吼靠盯，没有规则化运转" },
  { depth: "深处", color: "text-amber-700", bgColor: "bg-amber-50 border-amber-200", text: "对责任与协同的理解各不相同，同一套制度执行结果天差地别" },
];

const threeInsights = [
  { tag: "表层", tagBg: "bg-emerald-100", tagText: "text-emerald-700", text: "外在形态是否合理" },
  { tag: "中层", tagBg: "bg-blue-100", tagText: "text-blue-700", text: "运行规则是否健全" },
  { tag: "深层", tagBg: "bg-amber-100", tagText: "text-amber-700", text: "行为逻辑是否健康" },
];

/* Layer card data — Emerald / Blue / Amber */
const layerCards = [
  {
    key: "surface" as const,
    icon: Building2,
    num: "01",
    title: "表层",
    subtitle: "可见层",
    role: "承载组织",
    desc: "组织看得见、画得出来、列得出来的外在形态。",
    roleDesc: "是组织的骨架，让人看得见、摸得着。",
    tags: ["部门设置", "岗位编制", "汇报关系", "管理层级", "架构图"],
    conclusion: "表层决定组织的形态",
    colors: {
      bg: "bg-gradient-to-br from-emerald-50 to-emerald-100/50",
      bgActive: "bg-gradient-to-br from-emerald-100 to-emerald-200/60",
      border: "border-emerald-200/80",
      borderActive: "border-emerald-400",
      topLine: "from-emerald-400 to-emerald-600",
      iconBg: "bg-emerald-500",
      numColor: "text-emerald-400",
      titleColor: "text-emerald-800",
      subtitleBg: "bg-emerald-100 text-emerald-600 border-emerald-200",
      roleBg: "bg-gradient-to-r from-emerald-500 to-teal-500 text-white",
      descColor: "text-emerald-900/70",
      tagBg: "bg-white/80 text-emerald-700 border-emerald-200/60",
      conclusionBg: "bg-emerald-500/10 border-emerald-300/40",
      conclusionText: "text-emerald-700",
      dotColor: "text-emerald-400",
      ring: "ring-2 ring-emerald-400/40",
    },
  },
  {
    key: "middle" as const,
    icon: Cog,
    num: "02",
    title: "中层",
    subtitle: "规则层",
    role: "驱动组织",
    desc: "组织为了持续运转而建立的规则、流程、节奏与机制。",
    roleDesc: "是组织的引擎，让事情按规律运转。",
    tags: ["目标机制", "决策机制", "协同机制", "激励约束", "业务流程"],
    conclusion: "中层决定组织的效率",
    colors: {
      bg: "bg-gradient-to-br from-blue-50 to-blue-100/50",
      bgActive: "bg-gradient-to-br from-blue-100 to-blue-200/60",
      border: "border-blue-200/80",
      borderActive: "border-blue-400",
      topLine: "from-blue-400 to-blue-600",
      iconBg: "bg-blue-500",
      numColor: "text-blue-400",
      titleColor: "text-blue-800",
      subtitleBg: "bg-blue-100 text-blue-600 border-blue-200",
      roleBg: "bg-gradient-to-r from-blue-500 to-indigo-500 text-white",
      descColor: "text-blue-900/70",
      tagBg: "bg-white/80 text-blue-700 border-blue-200/60",
      conclusionBg: "bg-blue-500/10 border-blue-300/40",
      conclusionText: "text-blue-700",
      dotColor: "text-blue-400",
      ring: "ring-2 ring-blue-400/40",
    },
  },
  {
    key: "deep" as const,
    icon: Heart,
    num: "03",
    title: "深层",
    subtitle: "底层操作系统",
    role: "塑造组织",
    desc: "组织长期形成的价值取向、行为习惯、思维方式和默认判断标准。",
    roleDesc: "是组织的灵魂，决定一切行为的底色。",
    tags: ["价值取向", "行为习惯", "思维模式", "干部风格", "信任基础"],
    conclusion: "深层决定组织的持久力",
    colors: {
      bg: "bg-gradient-to-br from-amber-50 to-amber-100/50",
      bgActive: "bg-gradient-to-br from-amber-100 to-amber-200/60",
      border: "border-amber-200/80",
      borderActive: "border-amber-400",
      topLine: "from-amber-400 to-amber-600",
      iconBg: "bg-amber-500",
      numColor: "text-amber-400",
      titleColor: "text-amber-800",
      subtitleBg: "bg-amber-100 text-amber-600 border-amber-200",
      roleBg: "bg-gradient-to-r from-amber-500 to-orange-500 text-white",
      descColor: "text-amber-900/70",
      tagBg: "bg-white/80 text-amber-700 border-amber-200/60",
      conclusionBg: "bg-amber-500/10 border-amber-300/40",
      conclusionText: "text-amber-700",
      dotColor: "text-amber-400",
      ring: "ring-2 ring-amber-400/40",
    },
  },
];

/* 表层典型内容 */
const surfaceContents = [
  { num: "1", title: "部门设置", desc: "如市场、销售、研发、供应链、制造、品质、财务、人力等。" },
  { num: "2", title: "岗位设置", desc: "如产品经理、项目经理、研发工程师、采购专员等。" },
  { num: "3", title: "汇报关系", desc: "谁向谁汇报，谁管理谁，谁是直接上级。" },
  { num: "4", title: "管理层级", desc: "组织分几层，是扁平化还是多层级。" },
  { num: "5", title: "职责边界", desc: "大致上哪些事归哪个单元负责。" },
];

const surfaceProblems = [
  "部门重叠，谁都在做，谁也说不清谁主责",
  "职责真空，事情掉在部门之间的缝里",
  "汇报线复杂，多头管理",
  "层级太多，决策慢",
  "层级太少，管理跨度过大",
];

const surfaceLimitations = [
  "你可以有很清晰的架构图，但项目照样推不动",
  "你可以有完整的岗位设置，但跨部门照样扯皮",
  "你可以有合理的汇报关系，但结果还是出不来",
];

/* ── 中层数据 ── */
const middleProblems = [
  { label: "事情怎么启动", icon: Zap },
  { label: "事情由谁主导", icon: Users },
  { label: "不同部门怎么配合", icon: Settings },
  { label: "卡住了怎么升级", icon: ArrowRight },
  { label: "做得好怎么鼓励", icon: CheckCircle2 },
  { label: "做不好怎么纠偏", icon: RefreshCw },
  { label: "同样事情下次怎么做得更稳", icon: Shield },
];

const middleSymptoms = [
  "架构图很漂亮，但工作全靠老板盯",
  "流程写了很多，但关键项目还是靠临时协调",
  "KPI 有了，但部门目标互相打架",
  "例会很多，但没有真正闭环",
  "跨部门支持靠关系，不靠机制",
];

const middleCoreContents = [
  { num: "1", title: "目标机制", desc: "战略如何拆解成年度目标、部门目标、项目目标、岗位目标。" },
  { num: "2", title: "责任机制", desc: "谁主导，谁协助，谁拍板，谁对结果负责。" },
  { num: "3", title: "决策机制", desc: "哪些事情谁能决定，哪些事情要评审，哪些事情要升级。" },
  { num: "4", title: "协同机制", desc: "跨部门怎么配合，接口怎么定义，冲突怎么仲裁。" },
  { num: "5", title: "流程机制", desc: "事情按照什么路径和节点推进。" },
  { num: "6", title: "资源配置", desc: "关键项目优先拿什么资源，谁能调资源。" },
  { num: "7", title: "激励约束", desc: "奖什么，罚什么，提拔什么样的人，压制什么样的行为。" },
  { num: "8", title: "监督复盘", desc: "怎么发现偏差，怎么纠偏，怎么沉淀经验。" },
];

const middleEssence = [
  { title: "把复杂协作规则化", desc: "让多部门协作不靠临时喊。" },
  { title: "把管理意图动作化", desc: "让'客户导向、结果导向'不只停留在口号。" },
  { title: "把成功经验组织化", desc: "让一次做成的事情，下次还能做成。" },
];

const middleCommonIssues = [
  { title: "有制度，没机制", desc: "文件很多，但没人真按它运转。" },
  { title: "有流程，没闭环", desc: "步骤有了，但没人真正对结果负责。" },
  { title: "有会议，没决策", desc: "会开了很多，问题没解决。" },
  { title: "有责任，没权力", desc: "负责人只是背锅，没有推动能力。" },
  { title: "有考核，没导向", desc: "考核项很多，但不能真正牵引行为。" },
];

type LayerKey = "surface" | "middle" | "deep";

/* ===== Surface Detail Panel ===== */
function SurfaceDetail() {
  return (
    <div className="relative bg-white rounded-xl border-2 border-emerald-200 overflow-hidden shadow-sm">
      <div className="h-1 bg-gradient-to-r from-emerald-400 via-emerald-500 to-teal-500" />
      <div className="p-5 lg:p-6">
        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center shadow-lg shadow-emerald-400/20 shrink-0">
            <Building2 className="w-5.5 h-5.5 text-white" />
          </div>
          <div>
            <p className="text-[10px] text-emerald-500/60 font-bold tracking-[0.15em] uppercase" style={{ fontFamily: '"JetBrains Mono", monospace' }}>SURFACE LAYER</p>
            <h3 className="text-xl font-extrabold text-foreground tracking-tight">
              组织表层：组织看得见的<span className="bg-gradient-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent">"形"</span>
            </h3>
          </div>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed mb-4 pl-14">
          表层，是组织最容易被看到的部分。包括<span className="font-semibold text-emerald-700">部门设置</span>、<span className="font-semibold text-emerald-700">岗位设置</span>、<span className="font-semibold text-emerald-700">汇报关系</span>、<span className="font-semibold text-emerald-700">管理层级</span>、<span className="font-semibold text-emerald-700">职责划分</span>、<span className="font-semibold text-emerald-700">架构图</span>、<span className="font-semibold text-emerald-700">编制配置</span>。
        </p>
        <div className="h-px bg-gradient-to-r from-emerald-400/30 via-teal-400/20 to-transparent w-2/3 ml-14 mb-4" />

        {/* ① 表层解决什么问题 */}
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-2.5">
            <div className="w-6 h-6 rounded bg-emerald-100 flex items-center justify-center">
              <span className="text-xs font-bold text-emerald-600">①</span>
            </div>
            <h4 className="text-base font-bold text-emerald-800">表层解决什么问题</h4>
          </div>
          <div className="pl-8 flex flex-wrap gap-x-5 gap-y-1.5 mb-2.5">
            {["谁在什么位置", "谁归谁管理", "哪类事情由哪个组织单元承接", "复杂目标如何先被拆开"].map((item, i) => (
              <div key={i} className="flex items-center gap-1.5">
                <ChevronRight className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <p className="text-sm text-foreground/70">{item}</p>
              </div>
            ))}
          </div>
          <div className="ml-8 bg-emerald-50/80 border border-emerald-200/60 rounded-lg px-4 py-2.5">
            <p className="text-sm text-emerald-800/80 leading-relaxed">
              本质上，表层是在做一件事：<span className="font-bold text-emerald-700">把一个复杂目标拆成若干可以被不同角色承接的任务单元。</span>
            </p>
          </div>
        </div>

        {/* ② 表层的典型内容 */}
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-2.5">
            <div className="w-6 h-6 rounded bg-emerald-100 flex items-center justify-center">
              <span className="text-xs font-bold text-emerald-600">②</span>
            </div>
            <h4 className="text-base font-bold text-emerald-800">表层的典型内容</h4>
          </div>
          <div className="pl-8 grid grid-cols-2 lg:grid-cols-3 gap-2">
            {surfaceContents.map((item) => (
              <div key={item.num} className="bg-emerald-50/60 border border-emerald-100 rounded-lg px-3 py-2.5 hover:shadow-sm transition-shadow">
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 text-xs font-bold flex items-center justify-center shrink-0">{item.num}</span>
                  <p className="text-sm font-bold text-emerald-900">{item.title}</p>
                </div>
                <p className="text-xs text-foreground/60 leading-relaxed pl-7">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ③④ 表层为什么重要 + 表层的局限 — 并排 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* ③ 表层为什么重要 */}
          <div>
            <div className="flex items-center gap-2 mb-2.5">
              <div className="w-6 h-6 rounded bg-red-100 flex items-center justify-center">
                <span className="text-xs font-bold text-red-600">③</span>
              </div>
              <h4 className="text-base font-bold text-red-800">表层为什么重要</h4>
            </div>
            <div className="pl-8">
              <p className="text-sm text-foreground/70 leading-relaxed mb-2.5">
                因为如果表层不清楚，组织一开始就会<span className="font-semibold text-red-600">混乱</span>。典型问题有：
              </p>
              <div className="space-y-1.5 mb-2.5">
                {surfaceProblems.map((p, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <XCircle className="w-3.5 h-3.5 text-red-400 mt-0.5 shrink-0" />
                    <p className="text-sm text-red-700/70 leading-relaxed">{p}</p>
                  </div>
                ))}
              </div>
              <div className="bg-emerald-50/80 border border-emerald-200/60 rounded-lg px-4 py-2.5">
                <p className="text-sm text-emerald-800/80 leading-relaxed">
                  所以，表层的价值是：<span className="font-bold text-emerald-700">先把组织摆正。</span>
                </p>
              </div>
            </div>
          </div>

          {/* ④ 表层的局限 */}
          <div>
            <div className="flex items-center gap-2 mb-2.5">
              <div className="w-6 h-6 rounded bg-amber-100 flex items-center justify-center">
                <span className="text-xs font-bold text-amber-600">④</span>
              </div>
              <h4 className="text-base font-bold text-amber-800">表层的局限</h4>
            </div>
            <div className="pl-8">
              <p className="text-sm text-foreground/70 leading-relaxed mb-2.5">
                表层只能告诉你<span className="font-semibold text-amber-700">"怎么摆"</span>，不能保证<span className="font-semibold text-amber-700">"怎么跑"</span>。
              </p>
              <div className="space-y-1.5 mb-2.5">
                {surfaceLimitations.map((item, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <AlertCircle className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" />
                    <p className="text-sm text-amber-700/70 leading-relaxed">{item}</p>
                  </div>
                ))}
              </div>
              <div className="bg-gradient-to-r from-emerald-50/80 to-teal-50/60 border border-emerald-200/60 rounded-lg px-4 py-2.5">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                  <p className="text-sm text-foreground/80 leading-relaxed">
                    这说明：<span className="font-bold text-emerald-700">表层只是组织的骨架，不是组织的全部。</span>
                    <span className="text-foreground/50 ml-1">组织要真正运转，还需要中层的机制和深层的文化。</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ===== Middle Detail Panel ===== */
function MiddleDetail() {
  return (
    <div className="relative bg-white rounded-xl border-2 border-blue-200 overflow-hidden shadow-sm">
      <div className="h-1 bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-500" />
      <div className="p-4 lg:p-5">
        {/* Header */}
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center shadow-lg shadow-blue-400/20 shrink-0">
            <Cog className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-[10px] text-blue-500/60 font-bold tracking-[0.15em] uppercase" style={{ fontFamily: '"JetBrains Mono", monospace' }}>MIDDLE LAYER</p>
            <h3 className="text-xl font-extrabold text-foreground tracking-tight">
              组织中层：组织真正运转的<span className="bg-gradient-to-r from-blue-500 to-indigo-500 bg-clip-text text-transparent">{"\u201c法\u201d"}</span>
            </h3>
          </div>
        </div>
        <p className="text-xs text-muted-foreground leading-relaxed mb-2 pl-13">
          如果说表层是<span className="font-semibold text-emerald-600">骨架</span>，中层更像<span className="font-semibold text-blue-700">神经系统</span>和<span className="font-semibold text-blue-700">循环系统</span>。中层是让组织从&quot;摆出来&quot;变成&quot;跑起来&quot;的那一层。
        </p>
        <div className="h-px bg-gradient-to-r from-blue-400/30 via-indigo-400/20 to-transparent w-2/3 ml-13 mb-2" />

        {/* Row 1: Left(①+②stacked) + Right(③) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 mb-2">
          {/* Left column: ① + ② stacked */}
          <div className="space-y-2">
            {/* ① 什么是中层 */}
            <div>
              <div className="flex items-center gap-2 mb-1">
                <div className="w-5 h-5 rounded bg-blue-100 flex items-center justify-center">
                  <span className="text-[10px] font-bold text-blue-600">①</span>
                </div>
                <h4 className="text-sm font-bold text-blue-800">什么是中层</h4>
              </div>
              <div className="pl-7">
                <p className="text-xs text-foreground/70 leading-relaxed mb-1">
                  中层，是组织为了<span className="font-semibold text-blue-700">持续运转</span>而建立的<span className="font-semibold text-blue-700">规则系统</span>。主要包括：
                </p>
                <div className="flex flex-wrap gap-1">
                  {["目标管理", "责任划分", "决策机制", "协同机制", "业务流程", "会议节奏", "绩效激励", "监督复盘", "升级处理"].map((tag, i) => (
                    <span key={i} className="inline-flex items-center gap-1 px-1.5 py-px rounded-full text-[11px] font-semibold bg-blue-50 text-blue-700 border border-blue-200/60">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* ② 中层解决什么问题 */}
            <div>
              <div className="flex items-center gap-2 mb-1">
                <div className="w-5 h-5 rounded bg-blue-100 flex items-center justify-center">
                  <span className="text-[10px] font-bold text-blue-600">②</span>
                </div>
                <h4 className="text-sm font-bold text-blue-800">中层解决什么问题</h4>
              </div>
              <div className="pl-7 flex flex-wrap gap-1">
                {middleProblems.map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <div key={i} className="flex items-center gap-1 bg-blue-50/60 border border-blue-100 rounded-lg px-2 py-0.5">
                      <Icon className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                      <p className="text-xs text-foreground/70">{item.label}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right column: ③ 中层为什么最关键 */}
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-5 h-5 rounded bg-red-100 flex items-center justify-center">
                <span className="text-[10px] font-bold text-red-600">③</span>
              </div>
              <h4 className="text-sm font-bold text-red-800">中层为什么最关键</h4>
            </div>
            <div className="pl-7">
              <p className="text-xs text-foreground/70 leading-relaxed mb-1">
                很多企业的问题，不是没有架构，而是没有真正的<span className="font-semibold text-red-600">中层规则系统</span>。常见现象：
              </p>
              <div className="space-y-0.5 mb-1">
                {middleSymptoms.map((s, i) => (
                  <div key={i} className="flex items-start gap-1.5">
                    <XCircle className="w-3.5 h-3.5 text-red-400 mt-0.5 shrink-0" />
                    <p className="text-xs text-red-700/70 leading-relaxed">{s}</p>
                  </div>
                ))}
              </div>
              <div className="bg-amber-50/80 border border-amber-200/60 rounded-lg px-2.5 py-1">
                <p className="text-xs text-amber-800/80 leading-relaxed">
                  这些问题本质都说明：<span className="font-bold text-amber-700">表层存在，中层薄弱。</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Row 2: 总结条 — 全宽 */}
        <div className="bg-blue-50/80 border border-blue-200/60 rounded-lg px-3 py-1.5 mb-2">
          <p className="text-xs text-blue-800/80 leading-relaxed">
            也就是说，中层回答的是：<span className="font-bold text-blue-700">组织怎么转。</span>
          </p>
        </div>

        {/* Row 3: ⑤⑥ 中层的本质 + 常见问题 — 并排压缩 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 mb-2">
          {/* ⑤ 中层的本质 */}
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <div className="w-5 h-5 rounded bg-blue-100 flex items-center justify-center">
                <span className="text-[10px] font-bold text-blue-600">⑤</span>
              </div>
              <h4 className="text-sm font-bold text-blue-800">中层的本质</h4>
            </div>
            <div className="pl-7 space-y-1">
              {middleEssence.map((item, i) => (
                <div key={i} className="bg-blue-50/60 border border-blue-100 rounded-lg px-2.5 py-1">
                  <p className="text-xs font-bold text-blue-800">{i + 1}. {item.title}</p>
                  <p className="text-[11px] text-foreground/60 leading-snug">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* ⑥ 常见问题 */}
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <div className="w-5 h-5 rounded bg-amber-100 flex items-center justify-center">
                <span className="text-[10px] font-bold text-amber-600">⑥</span>
              </div>
              <h4 className="text-sm font-bold text-amber-800">中层的常见问题</h4>
            </div>
            <div className="pl-7 space-y-0.5">
              {middleCommonIssues.map((item, i) => (
                <div key={i} className="flex items-start gap-1.5">
                  <AlertCircle className="w-3 h-3 text-amber-400 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-amber-800">{item.title}</p>
                    <p className="text-[11px] text-foreground/60 leading-snug">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Row 4: ④ 中层包括哪些核心内容 — 全宽 */}
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <div className="w-5 h-5 rounded bg-blue-100 flex items-center justify-center">
              <span className="text-[10px] font-bold text-blue-600">④</span>
            </div>
            <h4 className="text-sm font-bold text-blue-800">中层包括哪些核心内容</h4>
          </div>
          <div className="pl-7 grid grid-cols-2 lg:grid-cols-4 gap-1">
            {middleCoreContents.map((item) => (
              <div key={item.num} className="bg-blue-50/60 border border-blue-100 rounded-lg px-2 py-1">
                <div className="flex items-center gap-1.5 mb-0.5">
                  <span className="w-4 h-4 rounded-full bg-blue-100 text-blue-600 text-[10px] font-bold flex items-center justify-center shrink-0">{item.num}</span>
                  <p className="text-xs font-bold text-blue-900">{item.title}</p>
                </div>
                <p className="text-[11px] text-foreground/60 leading-snug pl-[22px]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}


/* ===== Deep Detail Panel (placeholder) ===== */
function DeepDetail() {
  return (
    <div className="relative bg-white rounded-xl border-2 border-amber-200 overflow-hidden shadow-sm">
      <div className="h-1 bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500" />
      <div className="p-5 lg:p-6 flex flex-col items-center justify-center min-h-[400px]">
        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg shadow-amber-400/20 mb-4">
          <Heart className="w-7 h-7 text-white" />
        </div>
        <p className="text-[10px] text-amber-500/60 font-bold tracking-[0.15em] uppercase mb-1" style={{ fontFamily: '"JetBrains Mono", monospace' }}>DEEP LAYER</p>
        <h3 className="text-xl font-extrabold text-foreground tracking-tight mb-2">
          组织深层：组织长期运行的<span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">"魂"</span>
        </h3>
        <p className="text-sm text-muted-foreground text-center max-w-md">
          深层内容即将上线，敬请期待。深层是组织长期形成的价值取向、行为习惯、思维方式和默认判断标准。
        </p>
      </div>
    </div>
  );
}

export default function ThreeLayersSection() {
  const ref1 = useScrollReveal();
  const ref2 = useScrollReveal();
  const ref3 = useScrollReveal();
  const [activeLayer, setActiveLayer] = useState<LayerKey>("surface");

  return (
    <section id="three-layers" className="py-20 bg-muted/30">
      <div className="container mx-auto">
        <div ref={ref1} className="scroll-reveal">
          <SectionHeader
            number="02"
            icon={<Layers className="w-5 h-5 text-white" />}
            iconBg="bg-blue-600"
            title="组织三层模型"
            subtitle="组织不是只有架构图，它至少包含三个层次，由浅入深"
          />
        </div>

        {/* Why three layers — premium card */}
        <div ref={ref3} className="scroll-reveal mb-8">
          <div className="bg-white rounded-xl border border-border overflow-hidden shadow-sm">
            <div className="h-1 bg-gradient-to-r from-emerald-400 via-blue-500 to-amber-500" />
            <div className="p-6 lg:p-8">
              <div className="flex items-start gap-3 mb-6">
                <div className="w-9 h-9 rounded-lg bg-blue-100 flex items-center justify-center shrink-0 mt-0.5">
                  <Layers className="w-4.5 h-4.5 text-blue-600" />
                </div>
                <div>
                  <div className="flex items-center gap-2.5 mb-1">
                    <h3 className="text-base font-bold text-foreground">为什么要把组织分成三层</h3>
                    <span className="px-2 py-0.5 rounded text-[10px] font-semibold text-blue-600 bg-blue-50 border border-blue-100">认知前提</span>
                  </div>
                  <p className="text-sm text-muted-foreground">因为组织不是平面的，而是<span className="text-blue-600 font-semibold">立体的</span></p>
                </div>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                <div>
                  <div className="flex items-center gap-2 mb-3 pb-2 border-b border-amber-100">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
                    <p className="text-xs font-bold text-amber-600 tracking-wide">常见误区</p>
                  </div>
                  <div className="space-y-3">
                    {misconceptions.map((content, i) => (
                      <div key={i} className="flex items-start gap-2.5">
                        <span className="mt-0.5 w-5 h-5 rounded-full bg-amber-50 border border-amber-200 text-amber-600 text-[10px] font-bold flex items-center justify-center shrink-0">{i + 1}</span>
                        <p className="text-[13px] text-foreground/75 leading-relaxed">{content}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-3 pb-2 border-b border-blue-100">
                    <Eye className="w-3.5 h-3.5 text-blue-500" />
                    <p className="text-xs font-bold text-blue-600 tracking-wide">真实状态</p>
                  </div>
                  <div className="space-y-3">
                    {realStates.map((item, i) => (
                      <div key={i} className="flex items-start gap-2.5">
                        <span className={`mt-0.5 px-1.5 py-0.5 rounded text-[10px] font-bold border shrink-0 ${item.bgColor} ${item.color}`}>{item.depth}</span>
                        <p className="text-[13px] text-foreground/75 leading-relaxed">{item.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-3 pb-2 border-b border-emerald-100">
                    <Target className="w-3.5 h-3.5 text-emerald-500" />
                    <p className="text-xs font-bold text-emerald-600 tracking-wide">分层看清</p>
                  </div>
                  <div className="space-y-3">
                    {threeInsights.map((item, i) => (
                      <div key={i} className="flex items-center gap-2.5">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold shrink-0 ${item.tagBg} ${item.tagText}`}>{item.tag}</span>
                        <p className="text-[13px] text-foreground/75 leading-relaxed">{item.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="rounded-xl overflow-hidden border border-blue-100">
                <div className="bg-gradient-to-r from-emerald-50/40 via-blue-50/60 to-amber-50/40 px-5 py-5 lg:px-6">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-1 h-5 rounded-full bg-gradient-to-b from-emerald-400 via-blue-500 to-amber-500" />
                    <p className="text-xs font-bold text-blue-700 tracking-wider">核心认知</p>
                  </div>
                  <p className="text-[13px] text-foreground/70 leading-relaxed mb-3">
                    真正的组织建设，必须三层一起抓。大多数企业只关注表层，忽略中层，遗忘深层——这才是组织问题的根源。
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200">
                      <span className="w-2 h-2 rounded-full bg-emerald-500" />
                      <span className="text-xs font-bold text-emerald-700">表层</span>
                      <span className="text-xs text-emerald-600">决定形态</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 border border-blue-200">
                      <span className="w-2 h-2 rounded-full bg-blue-500" />
                      <span className="text-xs font-bold text-blue-700">中层</span>
                      <span className="text-xs text-blue-600">决定效率</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-50 border border-amber-200">
                      <span className="w-2 h-2 rounded-full bg-amber-500" />
                      <span className="text-xs font-bold text-amber-700">深层</span>
                      <span className="text-xs text-amber-600">决定持久力</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ===== Main big card wrapping everything ===== */}
        <div ref={ref2} className="scroll-reveal">
          <ContentSection
            icon={<Layers className="w-6 h-6 text-white" />}
            iconGradient="from-emerald-400 via-blue-500 to-amber-500"
            iconShadow="shadow-blue-400/20"
            iconRing="ring-blue-400/10"
            label="THREE-LAYER DEFINITION"
            labelColor="text-blue-500/60"
            title={<>三层的总定义</>}
            subtitle={<>组织由<span className="text-emerald-600 font-semibold">表层形态</span>、<span className="text-blue-600 font-semibold">中层规则</span>、<span className="text-amber-600 font-semibold">深层文化</span>三层构成，三层不是并列摆放，而是有因果关系的</>}
            accentLine="from-emerald-400 via-blue-500 to-amber-500"
            bgTail="to-blue-50/20"
            dividerGradient="from-emerald-400/20 via-blue-400/20"
          >
            <div className="flex flex-col xl:flex-row xl:items-stretch gap-5">
              {/* Left 1/3 — Three layer cards, clickable */}
              <div className="xl:w-[34%] flex flex-col gap-2 shrink-0">
                {layerCards.map((layer) => {
                  const Icon = layer.icon;
                  const isActive = activeLayer === layer.key;
                  return (
                    <div
                      key={layer.num}
                      onClick={() => setActiveLayer(layer.key)}
                      className={`relative rounded-xl ${isActive ? layer.colors.bgActive : layer.colors.bg} border ${isActive ? layer.colors.borderActive : layer.colors.border} ${isActive ? layer.colors.ring : ""} p-5 transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 overflow-hidden flex-1 cursor-pointer select-none`}
                    >
                      {/* Top accent line */}
                      <div className={`absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r ${layer.colors.topLine}`} />

                      {/* Header */}
                      <div className="flex items-start justify-between mb-2 pt-0.5">
                        <div className="flex items-center gap-2.5">
                          <div className={`w-8 h-8 rounded-lg ${layer.colors.iconBg} flex items-center justify-center shrink-0 shadow-sm`}>
                            <Icon className="w-4 h-4 text-white" />
                          </div>
                          <span className={`text-xs font-bold ${layer.colors.numColor}`}>{layer.num}</span>
                          <h4 className={`text-base font-extrabold ${layer.colors.titleColor}`}>{layer.title}</h4>
                          <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold border ${layer.colors.subtitleBg}`}>{layer.subtitle}</span>
                        </div>
                        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${layer.colors.roleBg} shadow-sm shrink-0`}>
                          {layer.role}
                        </span>
                      </div>

                      {/* Description */}
                      <p className={`text-sm leading-relaxed ${layer.colors.descColor} mb-2`}>{layer.desc}</p>

                      {/* Role description */}
                      <p className={`text-[13px] leading-relaxed ${layer.colors.descColor} mb-3`}>
                        <span className={`font-semibold ${layer.colors.titleColor}`}>作用：</span>
                        {layer.roleDesc}
                      </p>

                      {/* Tags */}
                      <div className="mb-3">
                        <p className="text-[10px] text-muted-foreground font-semibold mb-1.5 tracking-wide">主要包含</p>
                        <div className="flex flex-wrap gap-1.5">
                          {layer.tags.map((tag, ti) => (
                            <span
                              key={ti}
                              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold border ${layer.colors.tagBg} shadow-sm`}
                            >
                              <span className={`w-1.5 h-1.5 rounded-full ${layer.colors.iconBg}`} />
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Conclusion */}
                      <div className={`rounded-lg border ${layer.colors.conclusionBg} px-3 py-2.5`}>
                        <p className={`text-sm font-bold ${layer.colors.conclusionText} flex items-center gap-1.5`}>
                          <CheckCircle2 className="w-4 h-4 shrink-0" />
                          {layer.conclusion}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Right 2/3 — Detail panel, switches based on activeLayer */}
              <div className="xl:flex-1">
                {activeLayer === "surface" && <SurfaceDetail />}
                {activeLayer === "middle" && <MiddleDetail />}
                {activeLayer === "deep" && <DeepDetail />}
              </div>
            </div>
          </ContentSection>
        </div>
      </div>
    </section>
  );
}
