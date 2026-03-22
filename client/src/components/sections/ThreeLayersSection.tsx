/*
 * Design: Three-layer model section
 * Color scheme: Emerald (表层) → Blue (中层) → Amber (深层)
 * Layout: One ContentSection wrapping everything
 *   Left 1/3 = three layer cards (clickable, switch right panel)
 *   Right 2/3 = Detail panel (Surface / Middle / Deep layer detail)
 */
import { useState, useRef, useEffect, useCallback } from "react";
import { Layers, AlertTriangle, Eye, Target, Building2, Cog, Heart, ChevronRight, AlertCircle, CheckCircle2, XCircle, ArrowRight, FileText, Users, Settings, Shield, BarChart3, RefreshCw, Zap, Link2, Scale, Stethoscope, Lightbulb, BookOpen, Award } from "lucide-react";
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
    <div className="relative bg-white rounded-xl border-2 border-emerald-200 overflow-hidden shadow-sm" style={{minHeight:'750px'}}>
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
    <div className="relative bg-white rounded-xl border-2 border-blue-200 overflow-hidden shadow-sm" style={{minHeight:'750px'}}>
      <div className="h-1 bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-500" />
      <div className="p-4 lg:p-5">
        {/* Header */}
        <div className="flex items-center gap-3 mb-2">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center shadow-lg shadow-blue-400/20 shrink-0">
            <Cog className="w-5.5 h-5.5 text-white" />
          </div>
          <div>
            <p className="text-[10px] text-blue-500/60 font-bold tracking-[0.15em] uppercase" style={{ fontFamily: '"JetBrains Mono", monospace' }}>MIDDLE LAYER</p>
            <h3 className="text-xl font-extrabold text-foreground tracking-tight">
              组织中层：组织真正运转的<span className="bg-gradient-to-r from-blue-500 to-indigo-500 bg-clip-text text-transparent">{"\u201c法\u201d"}</span>
            </h3>
          </div>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed mb-2 pl-14">
          如果说表层是<span className="font-semibold text-emerald-600">骨架</span>，中层更像<span className="font-semibold text-blue-700">神经系统</span>和<span className="font-semibold text-blue-700">循环系统</span>。中层是让组织从&quot;摆出来&quot;变成&quot;跑起来&quot;的那一层。
        </p>
        <div className="h-px bg-gradient-to-r from-blue-400/30 via-indigo-400/20 to-transparent w-2/3 ml-14 mb-3" />

        {/* Row 1: Left(①+②stacked) + Right(③+⑥stacked) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 mb-3">
          {/* Left column: ① + ② stacked */}
          <div className="space-y-2">
            {/* ① 什么是中层 */}
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <div className="w-6 h-6 rounded bg-blue-100 flex items-center justify-center">
                  <span className="text-xs font-bold text-blue-600">①</span>
                </div>
                <h4 className="text-base font-bold text-blue-800">什么是中层</h4>
              </div>
              <div className="pl-8">
                <p className="text-sm text-foreground/70 leading-relaxed mb-1.5">
                  中层，是组织为了<span className="font-semibold text-blue-700">持续运转</span>而建立的<span className="font-semibold text-blue-700">规则系统</span>。主要包括：
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {["目标管理", "责任划分", "决策机制", "协同机制", "业务流程", "会议节奏", "绩效激励", "监督复盘", "升级处理"].map((tag, i) => (
                    <span key={i} className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200/60">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* ② 中层解决什么问题 */}
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <div className="w-6 h-6 rounded bg-blue-100 flex items-center justify-center">
                  <span className="text-xs font-bold text-blue-600">②</span>
                </div>
                <h4 className="text-base font-bold text-blue-800">中层解决什么问题</h4>
              </div>
              <div className="pl-8 flex flex-wrap gap-1.5">
                {middleProblems.map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <div key={i} className="flex items-center gap-1.5 bg-blue-50/60 border border-blue-100 rounded-lg px-2.5 py-1">
                      <Icon className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                      <p className="text-xs text-foreground/70">{item.label}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* ③ 中层的本质 */}
            <div>
              <div className="flex items-center gap-2 mb-1">
                <div className="w-6 h-6 rounded bg-blue-100 flex items-center justify-center">
                  <span className="text-xs font-bold text-blue-600">③</span>
                </div>
                <h4 className="text-base font-bold text-blue-800">中层的本质</h4>
              </div>
              <div className="pl-8 space-y-1">
                {middleEssence.map((item, i) => (
                  <div key={i} className="bg-blue-50/60 border border-blue-100 rounded-lg px-2.5 py-1.5 flex items-baseline gap-2">
                    <p className="text-xs font-bold text-blue-800 whitespace-nowrap shrink-0">{i + 1}. {item.title}</p>
                    <p className="text-[11px] text-foreground/50 leading-snug whitespace-nowrap">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right column: ④ 中层为什么最关键 + ⑤ 常见问题 */}
          <div className="space-y-2">
            {/* ④ 中层为什么最关键 */}
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <div className="w-6 h-6 rounded bg-red-100 flex items-center justify-center">
                  <span className="text-xs font-bold text-red-600">④</span>
                </div>
                <h4 className="text-base font-bold text-red-800">中层为什么最关键</h4>
              </div>
              <div className="pl-8">
                <p className="text-sm text-foreground/70 leading-relaxed mb-1.5">
                  很多企业的问题，不是没有架构，而是没有真正的<span className="font-semibold text-red-600">中层规则系统</span>。常见现象：
                </p>
                <div className="space-y-1 mb-1.5">
                  {middleSymptoms.map((s, i) => (
                    <div key={i} className="flex items-start gap-1.5">
                      <XCircle className="w-3.5 h-3.5 text-red-400 mt-0.5 shrink-0" />
                      <p className="text-xs text-red-700/70 leading-relaxed">{s}</p>
                    </div>
                  ))}
                </div>
                <div className="bg-amber-50/80 border border-amber-200/60 rounded-lg px-3 py-1.5">
                  <p className="text-xs text-amber-800/80 leading-relaxed">
                    这些问题本质都说明：<span className="font-bold text-amber-700">表层存在，中层薄弱。</span>
                  </p>
                </div>
              </div>
            </div>

            {/* ⑤ 中层的常见问题 */}
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <div className="w-6 h-6 rounded bg-amber-100 flex items-center justify-center">
                  <span className="text-xs font-bold text-amber-600">⑤</span>
                </div>
                <h4 className="text-base font-bold text-amber-800">中层的常见问题</h4>
              </div>
              <div className="pl-8 grid grid-cols-2 gap-x-3 gap-y-1">
                {middleCommonIssues.map((item, i) => (
                  <div key={i} className="flex items-start gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs font-semibold text-amber-800">{item.title}</p>
                      <p className="text-[11px] text-foreground/60 leading-snug">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Row 2: ⑥ 中层包括哪些核心内容 — 全宽，字号加大 */}
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <div className="w-6 h-6 rounded bg-blue-100 flex items-center justify-center">
              <span className="text-xs font-bold text-blue-600">⑥</span>
            </div>
            <h4 className="text-base font-bold text-blue-800">中层包括哪些核心内容</h4>
          </div>
          <div className="pl-8 grid grid-cols-2 lg:grid-cols-4 gap-1.5">
            {middleCoreContents.map((item) => (
              <div key={item.num} className="bg-blue-50/60 border border-blue-100 rounded-lg px-2.5 py-1.5">
                <div className="flex items-center gap-1.5 mb-0.5">
                  <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 text-xs font-bold flex items-center justify-center shrink-0">{item.num}</span>
                  <p className="text-sm font-bold text-blue-900">{item.title}</p>
                </div>
                <p className="text-xs text-foreground/60 leading-snug pl-[26px]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}


/* ===== Deep Detail Panel ===== */
function DeepDetail() {
  const deepIncludes = [
    { title: "价值观", desc: "组织认为什么重要，比如客户、质量、效率、长期主义、责任、真诚等。" },
    { title: "行为习惯", desc: "大家日常到底怎么做，比如是否主动补位、是否及时反馈、是否敢讲真话。" },
    { title: "思维模式", desc: "遇到问题是先找因果，还是先找借口；先看整体，还是先守本位。" },
    { title: "干部风格", desc: "干部到底是结果型、担当型、协同型，还是表演型、本位型、甩锅型。" },
    { title: "默认规则", desc: "很多事情制度没写，但大家都知道\u201c在这里该怎么做\u201d。" },
  ];

  const deepProblems = [
    { title: "口号文化", desc: "墙上写的是担当，现实中奖励的是会汇报的人。" },
    { title: "推诿文化", desc: "大家都先保护自己，再考虑目标。" },
    { title: "本位文化", desc: "部门利益高于整体结果。" },
    { title: "等待文化", desc: "事情不推到面前就不动，凡事等上级。" },
    { title: "表演文化", desc: "重形式、重汇报、重姿态，轻结果、轻闭环。" },
  ];

  return (
    <div className="relative bg-white rounded-xl border-2 border-amber-200 overflow-hidden shadow-sm" style={{minHeight:'750px'}}>
      <div className="h-1 bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500" />
      <div className="p-4 lg:p-5">
        {/* Header */}
        <div className="flex items-center gap-3 mb-2">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg shadow-amber-400/20 shrink-0">
            <Heart className="w-5.5 h-5.5 text-white" />
          </div>
          <div>
            <p className="text-xs text-amber-500/60 font-bold tracking-[0.15em] uppercase" style={{ fontFamily: '"JetBrains Mono", monospace' }}>DEEP LAYER</p>
            <h3 className="text-2xl font-extrabold text-foreground tracking-tight">
              组织深层：组织最隐性的<span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">{"\u201c魂\u201d"}</span>
            </h3>
          </div>
        </div>
        <p className="text-base text-muted-foreground leading-relaxed mb-2 pl-14">
          深层是最难看见的，但往往影响最大。
        </p>
        <div className="h-px bg-gradient-to-r from-amber-400/30 via-orange-400/20 to-transparent w-2/3 ml-14 mb-3" />

        {/* 两列布局：左63%(①②③④) + 右37%(⑤⑥⑦) */}
        <div className="grid grid-cols-1 lg:grid-cols-[55fr_45fr] gap-3">
          {/* 左列：①②③④ */}
          <div className="space-y-2">
            {/* ① 什么是深层 */}
            <div>
              <div className="flex items-center gap-2 mb-1">
                <div className="w-6 h-6 rounded bg-amber-100 flex items-center justify-center">
                  <span className="text-xs font-bold text-amber-600">①</span>
                </div>
                <h4 className="text-base font-bold text-amber-800">什么是深层</h4>
              </div>
              <div className="pl-8">
                <div className="flex flex-wrap gap-1 mb-1">
                  {["价值取向", "行为习惯", "思维方式", "默认规则", "集体理解"].map((tag, i) => (
                    <span key={i} className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-sm font-semibold bg-amber-50 text-amber-700 border border-amber-200/60">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="bg-amber-50/80 border border-amber-200/60 rounded-lg px-3 py-1">
                  <p className="text-sm text-amber-800/80">一句话：<span className="font-bold text-amber-700">深层是组织的底层操作系统。</span></p>
                </div>
              </div>
            </div>

            {/* ② 深层解决什么问题 */}
            <div>
              <div className="flex items-center gap-2 mb-1">
                <div className="w-6 h-6 rounded bg-amber-100 flex items-center justify-center">
                  <span className="text-xs font-bold text-amber-600">②</span>
                </div>
                <h4 className="text-base font-bold text-amber-800">深层解决什么问题</h4>
              </div>
              <div className="pl-8 grid grid-cols-2 gap-x-3 gap-y-0.5">
                {["大家遇到问题的第一反应", "大家怎么理解\u201c责任\u201d", "大家怎么看\u201c协同\u201d", "灰度地带的判断标准", "组织真正鼓励/容忍/排斥什么"].map((item, i) => (
                  <div key={i} className="flex items-start gap-1">
                    <span className="text-sm text-amber-500 mt-0.5 shrink-0">{"❶❷❸❹❺"[i]}</span>
                    <p className="text-sm text-foreground/70 leading-snug">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* ③ 为什么深层这么重要 */}
            <div>
              <div className="flex items-center gap-2 mb-1">
                <div className="w-6 h-6 rounded bg-red-100 flex items-center justify-center">
                  <span className="text-xs font-bold text-red-600">③</span>
                </div>
                <h4 className="text-base font-bold text-red-800">为什么深层这么重要</h4>
              </div>
              <div className="pl-8 grid grid-cols-2 gap-x-3 gap-y-0.5">
                {["客户投诉：先帮客户，还是先切责任？", "项目延期：先找解法，还是先找理由？", "跨部门冲突：围绕目标，还是守边界？", "干部面对错误：鼓励复盘，还是自保？"].map((item, i) => (
                  <div key={i} className="flex items-start gap-1">
                    <ChevronRight className="w-3.5 h-3.5 text-red-400 mt-0.5 shrink-0" />
                    <p className="text-sm text-red-700/70 leading-snug">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* ④ 深层主要包括什么 */}
            <div>
              <div className="flex items-center gap-2 mb-1">
                <div className="w-6 h-6 rounded bg-amber-100 flex items-center justify-center">
                  <span className="text-xs font-bold text-amber-600">④</span>
                </div>
                <h4 className="text-base font-bold text-amber-800">深层主要包括什么</h4>
              </div>
              <div className="pl-8 grid grid-cols-2 gap-1.5">
                {deepIncludes.map((item, i) => (
                  <div key={i} className="bg-amber-50/60 border border-amber-100 rounded-lg px-2.5 py-1.5">
                    <div className="flex items-center gap-1 mb-0.5">
                      <span className="w-4 h-4 rounded-full bg-amber-100 text-amber-600 text-[10px] font-bold flex items-center justify-center shrink-0">{i + 1}</span>
                      <p className="text-sm font-bold text-amber-900">{item.title}</p>
                    </div>
                    <p className="text-xs text-foreground/55 leading-snug pl-5">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 右列：⑤⑥⑦ */}
          <div className="space-y-2">
            {/* ⑤ 深层是怎么形成的 */}
            <div>
              <div className="flex items-center gap-2 mb-1">
                <div className="w-6 h-6 rounded bg-amber-100 flex items-center justify-center">
                  <span className="text-xs font-bold text-amber-600">⑤</span>
                </div>
                <h4 className="text-base font-bold text-amber-800">深层是怎么形成的</h4>
              </div>
              <div className="pl-8">
                <div className="flex flex-wrap gap-1 mb-1">
                  {["领导者行为", "干部风格", "提拔标准", "奖惩导向", "组织机制", "历史事件", "容忍/打击的行为"].map((tag, i) => (
                    <span key={i} className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-sm font-semibold bg-amber-50 text-amber-700 border border-amber-200/60">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="bg-gradient-to-r from-amber-50/80 to-orange-50/60 border border-amber-200/60 rounded-lg px-3 py-1">
                  <p className="text-sm text-amber-800/80">真正的文化：<span className="font-bold text-amber-700">被长期奖励出来、容忍出来、演示出来的。</span></p>
                </div>
              </div>
            </div>

            {/* ⑥ 深层的常见问题 */}
            <div>
              <div className="flex items-center gap-2 mb-1">
                <div className="w-6 h-6 rounded bg-red-100 flex items-center justify-center">
                  <span className="text-xs font-bold text-red-600">⑥</span>
                </div>
                <h4 className="text-base font-bold text-red-800">深层的常见问题</h4>
              </div>
              <div className="pl-8 space-y-1.5">
                {deepProblems.map((item, i) => (
                  <div key={i} className="flex items-start gap-1.5">
                    <AlertCircle className="w-3 h-3 text-red-400 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-sm font-semibold text-red-800">{item.title}</p>
                      <p className="text-xs text-foreground/55 leading-snug">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* ⑦ 深层和中层的关系 */}
            <div>
              <div className="flex items-center gap-2 mb-1">
                <div className="w-6 h-6 rounded bg-blue-100 flex items-center justify-center">
                  <span className="text-xs font-bold text-blue-600">⑦</span>
                </div>
                <h4 className="text-base font-bold text-blue-800">深层和中层的关系</h4>
              </div>
              <div className="pl-8">
                <div className="bg-blue-50/80 border border-blue-200/60 rounded-lg px-3 py-1 mb-1">
                  <p className="text-sm text-blue-800/80"><span className="font-bold text-blue-700">中层是规则系统，深层是规则背后的行为土壤。</span></p>
                </div>
                <div className="grid grid-cols-2 gap-1.5 mb-1">
                  <div className="bg-emerald-50/60 border border-emerald-100 rounded-lg px-2 py-1">
                    <p className="text-sm font-bold text-emerald-800">结果导向的组织</p>
                    <p className="text-xs text-foreground/60">升级是为了解决问题。</p>
                  </div>
                  <div className="bg-red-50/60 border border-red-100 rounded-lg px-2 py-1">
                    <p className="text-sm font-bold text-red-800">甩锅导向的组织</p>
                    <p className="text-xs text-foreground/60">升级是为了留证据、自保。</p>
                  </div>
                </div>
                <div className="bg-gradient-to-r from-amber-50/80 to-orange-50/60 border border-amber-200/60 rounded-lg px-3 py-1">
                  <p className="text-sm text-amber-800/80"><span className="font-bold text-amber-700">机制是明规则，深层是暗规则。</span></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const LAYERS_ORDER: LayerKey[] = ["surface", "middle", "deep"];

export default function ThreeLayersSection() {
  const ref1 = useScrollReveal();
  const ref2 = useScrollReveal();
  const ref3 = useScrollReveal();
  const [activeLayer, setActiveLayer] = useState<LayerKey>("surface");
  const layerContainerRef = useRef<HTMLDivElement>(null);
  const scrollSectionRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Calculate scroll progress within the 3D flip section using RAF for smooth 60fps
  const rafRef = useRef<number>(0);
  const progressRef = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        if (!scrollSectionRef.current) return;
        const rect = scrollSectionRef.current.getBoundingClientRect();
        const sectionHeight = scrollSectionRef.current.offsetHeight;
        const viewportHeight = window.innerHeight;
        const rawProgress = -rect.top / (sectionHeight - viewportHeight);
        const progress = Math.max(0, Math.min(1, rawProgress));
        progressRef.current = progress;
        setScrollProgress(progress);

        // Auto-switch active layer based on scroll progress
        const layerIndex = Math.min(2, Math.floor(progress * 3));
        const newLayer = LAYERS_ORDER[layerIndex];
        setActiveLayer(prev => prev !== newLayer ? newLayer : prev);
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Easing functions for smooth animation
  const easeInOutCubic = (t: number) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const easeOutQuad = (t: number) => 1 - (1 - t) * (1 - t);

  // 3D flip: top part rotates back first, bottom follows
  const getPanelStyle = (index: number): React.CSSProperties => {
    const base: React.CSSProperties = {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      willChange: 'transform, opacity',
      backfaceVisibility: 'hidden',
      transformStyle: 'preserve-3d' as const,
    };

    const isLastPanel = index === 2;
    const panelStart = index / 3;
    const panelEnd = isLastPanel ? 1 : (index + 1) / 3;
    const panelRange = panelEnd - panelStart;
    const panelProgress = Math.max(0, (scrollProgress - panelStart) / panelRange);

    // Not yet visible — waiting below
    if (scrollProgress < panelStart) {
      return {
        ...base,
        opacity: 0,
        transform: 'perspective(1200px) rotateX(90deg)',
        transformOrigin: 'bottom center',
        zIndex: 0,
        pointerEvents: 'none',
      };
    }

    // Already flipped away
    if (!isLastPanel && scrollProgress >= panelEnd) {
      return {
        ...base,
        opacity: 0,
        transform: 'perspective(1200px) rotateX(-90deg)',
        transformOrigin: 'top center',
        zIndex: 0,
        pointerEvents: 'none',
      };
    }

    // Last panel locked after 30%
    if (isLastPanel && scrollProgress >= panelStart + panelRange * 0.3) {
      return {
        ...base,
        opacity: 1,
        transform: 'perspective(1200px) rotateX(0deg)',
        transformOrigin: 'top center',
        zIndex: 10,
        pointerEvents: 'auto',
      };
    }

    // Active — fully visible (surface=0.6 longer pause, others=0.2)
    const exitThreshold = isLastPanel ? 1 : (index === 0 ? 0.6 : 0.2);
    if (panelProgress <= exitThreshold) {
      return {
        ...base,
        opacity: 1,
        transform: 'perspective(1200px) rotateX(0deg)',
        transformOrigin: 'top center',
        zIndex: 10,
        pointerEvents: 'auto',
      };
    }

    // Exit: rotate backward from top edge, top disappears first
    const rawExit = (panelProgress - exitThreshold) / (1 - exitThreshold);
    const exitProgress = easeInOutCubic(Math.min(1, rawExit));
    const rotateX = -90 * exitProgress;
    const opacity = 1 - exitProgress;
    const shadowY = 20 * (1 - exitProgress);
    const shadowBlur = 40 * (1 - exitProgress);
    const shadowAlpha = 0.15 * (1 - exitProgress);

    return {
      ...base,
      opacity,
      transform: `perspective(1200px) rotateX(${rotateX}deg)`,
      transformOrigin: 'top center',
      zIndex: 10 - Math.floor(exitProgress * 5),
      pointerEvents: exitProgress > 0.3 ? 'none' : 'auto',
      boxShadow: `0 ${shadowY}px ${shadowBlur}px rgba(0,0,0,${shadowAlpha})`,
    };
  };

  // Enter style — flip in from bottom edge
  const getEnterStyle = (index: number): React.CSSProperties => {
    const base: React.CSSProperties = {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      willChange: 'transform, opacity',
      backfaceVisibility: 'hidden',
      transformStyle: 'preserve-3d' as const,
    };

    const panelStart = index / 3;
    const prevEnd = panelStart;
    const prevExitStart = prevEnd - (1/3) * 0.4;

    if (index === 0 || scrollProgress < prevExitStart) {
      return getPanelStyle(index);
    }

    if (scrollProgress >= panelStart) {
      return getPanelStyle(index);
    }

    // Entering: flip in from bottom
    const rawEnter = (scrollProgress - prevExitStart) / (prevEnd - prevExitStart);
    const enterProgress = easeOutQuad(Math.min(1, rawEnter));
    const rotateX = 90 * (1 - enterProgress);
    const opacity = enterProgress;
    const shadowY = 20 * enterProgress;
    const shadowBlur = 40 * enterProgress;
    const shadowAlpha = 0.1 * enterProgress;

    return {
      ...base,
      opacity,
      transform: `perspective(1200px) rotateX(${rotateX}deg)`,
      transformOrigin: 'bottom center',
      zIndex: 5,
      pointerEvents: 'none',
      boxShadow: `0 ${shadowY}px ${shadowBlur}px rgba(0,0,0,${shadowAlpha})`,
    };
  };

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

        {/* ===== Main 3D flip scroll section ===== */}
        <div ref={scrollSectionRef} style={{ height: '300vh', isolation: 'isolate' }} className="relative">
          {/* Title area — scrolls normally */}
          <div ref={ref2} className="scroll-reveal">
            <ContentSection
              icon={<Layers className="w-6 h-6 text-white" />}
              iconGradient="from-emerald-400 via-blue-500 to-amber-500"
              iconShadow="shadow-blue-400/20"
              iconRing="ring-blue-400/10"
              label="THREE-LAYER DEFINITION"
              labelColor="text-blue-500/60"
              title={<>组织三层架构的"表·法·魂"</>}
              subtitle={<>组织由<span className="text-emerald-600 font-semibold">表层形态</span>、<span className="text-blue-600 font-semibold">中层规则</span>、<span className="text-amber-600 font-semibold">深层文化</span>三层构成，三层不是并列摆放，而是有因果关系的</>}
              accentLine="from-emerald-400 via-blue-500 to-amber-500"
              bgTail="to-blue-50/20"
              dividerGradient="from-emerald-400/20 via-blue-400/20"
            >
              <div />
            </ContentSection>
          </div>
          {/* Cards + detail panels — sticky at top 15px */}
          <div className="sticky top-[15px]" style={{ height: 'calc(100vh - 30px)' }}>
            <div ref={layerContainerRef} className="flex flex-col xl:flex-row xl:items-start gap-5 h-full">
                  {/* Left 1/3 — Three layer cards, sticky */}
                  <div className="xl:w-[34%] flex flex-col gap-2 shrink-0">
                    {layerCards.map((layer) => {
                      const Icon = layer.icon;
                      const isActive = activeLayer === layer.key;
                      return (
                        <div
                          key={layer.num}
                          onClick={() => {
                            const idx = LAYERS_ORDER.indexOf(layer.key);
                            if (scrollSectionRef.current) {
                              const sectionTop = scrollSectionRef.current.getBoundingClientRect().top + window.scrollY;
                              const sectionHeight = scrollSectionRef.current.offsetHeight;
                              const viewportHeight = window.innerHeight;
                              const targetProgress = idx / 3 + 0.05;
                              const targetScroll = sectionTop + targetProgress * (sectionHeight - viewportHeight);
                              window.scrollTo({ top: targetScroll, behavior: 'smooth' });
                            }
                          }}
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

                  {/* Right 2/3 — 3D flip panels */}
                  <div className="xl:flex-1 relative" style={{ minHeight: '750px', perspective: '1500px', perspectiveOrigin: 'center center' }}>
                    {/* Surface Detail */}
                    <div
                      style={{
                        ...getPanelStyle(0),
                        transition: 'none',
                      }}
                    >
                      <SurfaceDetail />
                    </div>
                    {/* Middle Detail */}
                    <div
                      style={{
                        ...(scrollProgress < 1/3 ? getEnterStyle(1) : getPanelStyle(1)),
                        transition: 'none',
                      }}
                    >
                      <MiddleDetail />
                    </div>
                    {/* Deep Detail */}
                    <div
                      style={{
                        ...(scrollProgress < 2/3 ? getEnterStyle(2) : getPanelStyle(2)),
                        transition: 'none',
                      }}
                    >
                      <DeepDetail />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        {/* ===== 新增内容区块：三层关系说明 ===== */}
        <div className="container mx-auto">
        <div className="mt-[175px] grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">

          {/* 左列：①③⑥ */}
          <div className="flex flex-col gap-4">
                    {/* ① 三层之间的因果关系 */}
          <div className="bg-white rounded-xl border border-border overflow-hidden shadow-sm">
            <div className="h-1 bg-gradient-to-r from-emerald-400 via-blue-500 to-amber-500" />
            <div className="p-5 lg:p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-emerald-400 via-blue-500 to-amber-500 flex items-center justify-center shrink-0">
                  <Link2 className="w-4.5 h-4.5 text-white" />
                </div>
                <div>
                  <div className="flex items-center gap-2.5 mb-0.5">
                    <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 text-xs font-bold flex items-center justify-center shrink-0">{"\u2460"}</span>
                    <h3 className="text-lg font-bold text-foreground">三层之间的因果关系</h3>
                    <span className="px-2 py-0.5 rounded text-[10px] font-semibold text-blue-600 bg-blue-50 border border-blue-100">层间逻辑</span>
                  </div>
                  <p className="text-sm text-muted-foreground">三层不是并列摆放，而是有<span className="text-blue-600 font-semibold">因果关系</span>的</p>
                </div>
              </div>

              <div className="space-y-2.5 mb-4">
                {[
                  { from: "表层", fromBg: "bg-emerald-100 text-emerald-700 border-emerald-200", arrow: "决定了", to: "中层", toBg: "bg-blue-100 text-blue-700 border-blue-200", desc: "你怎么摆组织，决定了你需要什么样的运转规则。" },
                  { from: "中层", fromBg: "bg-blue-100 text-blue-700 border-blue-200", arrow: "塑造了", to: "深层", toBg: "bg-amber-100 text-amber-700 border-amber-200", desc: "你怎么定规则、怎么奖惩、怎么决策，长期就会塑造出什么样的文化。" },
                  { from: "深层", fromBg: "bg-amber-100 text-amber-700 border-amber-200", arrow: "反过来影响", to: "表层和中层", toBg: "bg-emerald-100 text-emerald-700 border-emerald-200", desc: "文化一旦形成，会反过来影响组织的结构设计和机制执行。" },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 bg-slate-50/80 border border-slate-100 rounded-lg px-4 py-3">
                    <span className={`px-2 py-0.5 rounded text-xs font-bold border shrink-0 mt-0.5 ${item.fromBg}`}>{item.from}</span>
                    <ArrowRight className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                    <span className={`px-2 py-0.5 rounded text-xs font-bold border shrink-0 mt-0.5 ${item.toBg}`}>{item.to}</span>
                    <p className="text-sm text-foreground/70 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>

              <div className="bg-gradient-to-r from-emerald-50/60 via-blue-50/60 to-amber-50/60 border border-blue-200/60 rounded-lg px-5 py-3">
                <div className="flex items-start gap-2">
                  <RefreshCw className="w-4 h-4 text-blue-500 mt-0.5 shrink-0" />
                  <p className="text-sm text-foreground/80 leading-relaxed">
                    所以，<span className="font-bold text-blue-700">三层是一个循环系统</span>，不是三个独立模块。改任何一层，都会影响另外两层。
                  </p>
                </div>
              </div>
            </div>
          </div>


                    {/* ③ 怎么判断一个组织三层是否健康 */}
          <div className="bg-white rounded-xl border border-border overflow-hidden shadow-sm">
            <div className="h-1 bg-gradient-to-r from-teal-400 via-cyan-500 to-blue-500" />
            <div className="p-5 lg:p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-teal-400 to-cyan-500 flex items-center justify-center shrink-0">
                  <Stethoscope className="w-4.5 h-4.5 text-white" />
                </div>
                <div>
                  <div className="flex items-center gap-2.5 mb-0.5">
                    <span className="w-6 h-6 rounded-full bg-teal-100 text-teal-600 text-xs font-bold flex items-center justify-center shrink-0">{"\u2462"}</span>
                    <h3 className="text-lg font-bold text-foreground">怎么判断一个组织三层是否健康</h3>
                    <span className="px-2 py-0.5 rounded text-[10px] font-semibold text-teal-600 bg-teal-50 border border-teal-100">诊断标准</span>
                  </div>
                  <p className="text-sm text-muted-foreground">分别从三层<span className="text-teal-600 font-semibold">逐层检查</span></p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {/* 看表层 */}
                <div className="bg-emerald-50/40 border border-emerald-200/60 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Building2 className="w-4 h-4 text-emerald-600" />
                    <h4 className="text-base font-bold text-emerald-800">看表层</h4>
                  </div>
                  <div className="space-y-2">
                    {[
                      "部门设置是否合理？",
                      "岗位职责是否清晰？",
                      "汇报关系是否简洁？",
                      "管理层级是否适当？",
                    ].map((q, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <ChevronRight className="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" />
                        <p className="text-sm text-emerald-800/80">{q}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 看中层 */}
                <div className="bg-blue-50/40 border border-blue-200/60 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Cog className="w-4 h-4 text-blue-600" />
                    <h4 className="text-base font-bold text-blue-800">看中层</h4>
                  </div>
                  <div className="space-y-2">
                    {[
                      "目标是否层层拆解到位？",
                      "责任是否清晰到人？",
                      "决策机制是否明确？",
                      "跨部门协同是否有规则？",
                      "激励是否真正牵引行为？",
                    ].map((q, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <ChevronRight className="w-3.5 h-3.5 text-blue-400 mt-0.5 shrink-0" />
                        <p className="text-sm text-blue-800/80">{q}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 看深层 */}
                <div className="bg-amber-50/40 border border-amber-200/60 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Heart className="w-4 h-4 text-amber-600" />
                    <h4 className="text-base font-bold text-amber-800">看深层</h4>
                  </div>
                  <div className="space-y-2">
                    {[
                      "遇到问题，大家的第一反应是什么？",
                      "跨部门冲突时，是围绕目标还是守边界？",
                      "干部犯错时，组织鼓励复盘还是自保？",
                      "制度没写的事，大家默认怎么做？",
                    ].map((q, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <ChevronRight className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" />
                        <p className="text-sm text-amber-800/80">{q}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>


                    {/* ⑥ 最后一层总结 */}
          <div className="bg-white rounded-xl border border-border overflow-hidden shadow-sm">
            <div className="h-1 bg-gradient-to-r from-emerald-400 via-blue-500 to-amber-500" />
            <div className="p-5 lg:p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-emerald-400 via-blue-500 to-amber-500 flex items-center justify-center shrink-0">
                  <Award className="w-4.5 h-4.5 text-white" />
                </div>
                <div>
                  <div className="flex items-center gap-2.5 mb-0.5">
                    <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 text-xs font-bold flex items-center justify-center shrink-0">{"\u2465"}</span>
                    <h3 className="text-lg font-bold text-foreground">最后一层总结</h3>
                    <span className="px-2 py-0.5 rounded text-[10px] font-semibold text-blue-600 bg-blue-50 border border-blue-100">核心结论</span>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-slate-50 via-white to-blue-50/20 border border-slate-200 rounded-xl p-5 mb-4">
                <p className="text-base text-foreground/80 leading-loose mb-4">
                  组织不是一张架构图，也不是一套制度文件。它是一个由<span className="font-bold text-emerald-700">表层形态</span>、<span className="font-bold text-blue-700">中层规则</span>、<span className="font-bold text-amber-700">深层文化</span>共同构成的<span className="font-bold text-foreground">立体系统</span>。
                </p>
                <p className="text-base text-foreground/80 leading-loose mb-4">
                  大多数企业的组织问题，不是没有架构，而是<span className="font-semibold text-red-600">中层薄弱、深层缺失</span>。只有三层对齐、联动、匹配，组织才能真正高效运转，持续产出结果。
                </p>
                <p className="text-base text-foreground/80 leading-loose">
                  理解三层模型，是组织建设的<span className="font-bold text-blue-700">认知起点</span>。从这里出发，才能系统性地诊断问题、设计方案、推动变革。
                </p>
              </div>

              <div className="bg-gradient-to-r from-emerald-500/10 via-blue-500/10 to-amber-500/10 border border-blue-200/60 rounded-lg px-5 py-4">
                <div className="flex items-center gap-3">
                  <div className="flex gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-emerald-500" />
                    <span className="w-3 h-3 rounded-full bg-blue-500" />
                    <span className="w-3 h-3 rounded-full bg-amber-500" />
                  </div>
                  <p className="text-base font-bold text-foreground">
                    表·法·魂，三层合一，才是完整的组织。
                  </p>
                </div>
              </div>
            </div>
          </div>

          </div>

          {/* 右列：②④⑤ */}
          <div className="flex flex-col gap-4">
                    {/* ② 三层失衡会怎样 */}
          <div className="bg-white rounded-xl border border-border overflow-hidden shadow-sm">
            <div className="h-1 bg-gradient-to-r from-red-400 via-amber-500 to-red-400" />
            <div className="p-5 lg:p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-red-400 to-amber-500 flex items-center justify-center shrink-0">
                  <Scale className="w-4.5 h-4.5 text-white" />
                </div>
                <div>
                  <div className="flex items-center gap-2.5 mb-0.5">
                    <span className="w-6 h-6 rounded-full bg-red-100 text-red-600 text-xs font-bold flex items-center justify-center shrink-0">{"\u2461"}</span>
                    <h3 className="text-lg font-bold text-foreground">三层失衡会怎样</h3>
                    <span className="px-2 py-0.5 rounded text-[10px] font-semibold text-red-600 bg-red-50 border border-red-100">风险警示</span>
                  </div>
                  <p className="text-sm text-muted-foreground">三层不对齐，组织就会出现<span className="text-red-600 font-semibold">系统性问题</span></p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 mb-4">
                {[
                  {
                    title: "有表层，没中层",
                    titleColor: "text-emerald-800",
                    borderColor: "border-emerald-200",
                    topLine: "bg-emerald-400",
                    desc: "架构图画得很好，但事情推不动、没有规则化运转。",
                    symptom: "看起来有组织，实际靠人盯。",
                    symptomColor: "text-red-600",
                  },
                  {
                    title: "有中层，没深层",
                    titleColor: "text-blue-800",
                    borderColor: "border-blue-200",
                    topLine: "bg-blue-400",
                    desc: "制度流程都有，但执行走样、阳奉阴违。",
                    symptom: "规则在纸上，行为在地上。",
                    symptomColor: "text-red-600",
                  },
                  {
                    title: "有深层，没表层和中层",
                    titleColor: "text-amber-800",
                    borderColor: "border-amber-200",
                    topLine: "bg-amber-400",
                    desc: "大家价值观很一致，但缺乏结构和规则，靠默契运转。",
                    symptom: "小团队能跑，规模一大就乱。",
                    symptomColor: "text-red-600",
                  },
                ].map((item, i) => (
                  <div key={i} className={`relative bg-white rounded-lg border ${item.borderColor} overflow-hidden shadow-sm`}>
                    <div className={`h-1 ${item.topLine}`} />
                    <div className="p-4">
                      <h4 className={`text-base font-bold ${item.titleColor} mb-2`}>{item.title}</h4>
                      <p className="text-sm text-foreground/70 leading-relaxed mb-2">{item.desc}</p>
                      <div className="bg-red-50/80 border border-red-200/60 rounded-lg px-3 py-2">
                        <p className={`text-sm font-semibold ${item.symptomColor}`}>{item.symptom}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-gradient-to-r from-emerald-50/60 via-blue-50/60 to-amber-50/60 border border-blue-200/60 rounded-lg px-5 py-3">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                  <p className="text-sm text-foreground/80 leading-relaxed">
                    <span className="font-bold text-emerald-700">三层必须一致、联动、匹配。</span>
                    <span className="text-foreground/60 ml-1">只有三层对齐，组织才能真正高效运转。</span>
                  </p>
                </div>
              </div>
            </div>
          </div>


                    {/* ④ 对管理者最重要的启示是什么 */}
          <div className="bg-white rounded-xl border border-border overflow-hidden shadow-sm">
            <div className="h-1 bg-gradient-to-r from-violet-400 via-purple-500 to-indigo-500" />
            <div className="p-5 lg:p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-violet-400 to-indigo-500 flex items-center justify-center shrink-0">
                  <Lightbulb className="w-4.5 h-4.5 text-white" />
                </div>
                <div>
                  <div className="flex items-center gap-2.5 mb-0.5">
                    <span className="w-6 h-6 rounded-full bg-violet-100 text-violet-600 text-xs font-bold flex items-center justify-center shrink-0">{"\u2463"}</span>
                    <h3 className="text-lg font-bold text-foreground">对管理者最重要的启示是什么</h3>
                    <span className="px-2 py-0.5 rounded text-[10px] font-semibold text-violet-600 bg-violet-50 border border-violet-100">管理洞察</span>
                  </div>
                  <p className="text-sm text-muted-foreground">理解三层模型后，管理者应该<span className="text-violet-600 font-semibold">记住四件事</span></p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  { num: "1", title: "不要只抓表层", desc: "画架构图、定岗位只是起点，不是终点。组织建设必须深入到中层规则和深层文化。", color: "emerald" },
                  { num: "2", title: "中层是最该花精力的地方", desc: "大多数组织问题出在中层薄弱——有架构没规则，有制度没执行，有流程没闭环。", color: "blue" },
                  { num: "3", title: "深层不能靠口号", desc: "文化不是喊出来的，是被长期的奖惩、提拔、容忍和领导者行为塑造出来的。", color: "amber" },
                  { num: "4", title: "三层要一起抓", desc: "改结构不改规则，没用；改规则不改文化，走样。三层联动，才能真正改变组织。", color: "violet" },
                ].map((item) => {
                  const colorMap: Record<string, { numBg: string; numText: string; titleColor: string; borderColor: string }> = {
                    emerald: { numBg: "bg-emerald-100", numText: "text-emerald-600", titleColor: "text-emerald-800", borderColor: "border-emerald-200" },
                    blue: { numBg: "bg-blue-100", numText: "text-blue-600", titleColor: "text-blue-800", borderColor: "border-blue-200" },
                    amber: { numBg: "bg-amber-100", numText: "text-amber-600", titleColor: "text-amber-800", borderColor: "border-amber-200" },
                    violet: { numBg: "bg-violet-100", numText: "text-violet-600", titleColor: "text-violet-800", borderColor: "border-violet-200" },
                  };
                  const c = colorMap[item.color];
                  return (
                    <div key={item.num} className={`bg-slate-50/60 border ${c.borderColor} rounded-lg px-4 py-3.5`}>
                      <div className="flex items-center gap-2.5 mb-2">
                        <span className={`w-6 h-6 rounded-full ${c.numBg} ${c.numText} text-xs font-bold flex items-center justify-center shrink-0`}>{item.num}</span>
                        <h4 className={`text-base font-bold ${c.titleColor}`}>{item.title}</h4>
                      </div>
                      <p className="text-sm text-foreground/70 leading-relaxed pl-8">{item.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>


                    {/* ⑤ 一套最通俗的记法 */}
          <div className="bg-white rounded-xl border border-border overflow-hidden shadow-sm">
            <div className="h-1 bg-gradient-to-r from-sky-400 via-blue-500 to-teal-400" />
            <div className="p-5 lg:p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-sky-400 to-teal-500 flex items-center justify-center shrink-0">
                  <BookOpen className="w-4.5 h-4.5 text-white" />
                </div>
                <div>
                  <div className="flex items-center gap-2.5 mb-0.5">
                    <span className="w-6 h-6 rounded-full bg-sky-100 text-sky-600 text-xs font-bold flex items-center justify-center shrink-0">{"\u2464"}</span>
                    <h3 className="text-lg font-bold text-foreground">一套最通俗的记法</h3>
                    <span className="px-2 py-0.5 rounded text-[10px] font-semibold text-sky-600 bg-sky-50 border border-sky-100">速记口诀</span>
                  </div>
                  <p className="text-sm text-muted-foreground">用最简单的方式<span className="text-sky-600 font-semibold">记住三层</span></p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {/* 简记 */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-2 py-0.5 rounded text-xs font-bold bg-sky-100 text-sky-700 border border-sky-200">简记</span>
                  </div>
                  <div className="space-y-2.5">
                    {[
                      { layer: "表层", layerBg: "bg-emerald-100 text-emerald-700", eq: "=", word: "形", wordColor: "text-emerald-700", desc: "组织长什么样" },
                      { layer: "中层", layerBg: "bg-blue-100 text-blue-700", eq: "=", word: "法", wordColor: "text-blue-700", desc: "组织怎么转" },
                      { layer: "深层", layerBg: "bg-amber-100 text-amber-700", eq: "=", word: "魂", wordColor: "text-amber-700", desc: "组织凭什么能持续" },
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3 bg-slate-50/80 border border-slate-100 rounded-lg px-4 py-2.5">
                        <span className={`px-2 py-0.5 rounded text-xs font-bold border ${item.layerBg}`}>{item.layer}</span>
                        <span className="text-sm text-foreground/40">{item.eq}</span>
                        <span className={`text-lg font-extrabold ${item.wordColor}`}>{item.word}</span>
                        <span className="text-sm text-foreground/60">{item.desc}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 压缩版 */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-2 py-0.5 rounded text-xs font-bold bg-violet-100 text-violet-700 border border-violet-200">压缩版</span>
                  </div>
                  <div className="bg-gradient-to-br from-slate-50 via-white to-blue-50/30 border border-slate-200 rounded-lg p-5">
                    <p className="text-base text-foreground/80 leading-loose">
                      <span className="font-bold text-emerald-700">表层</span>告诉你<span className="font-semibold">「怎么摆」</span>，
                    </p>
                    <p className="text-base text-foreground/80 leading-loose">
                      <span className="font-bold text-blue-700">中层</span>告诉你<span className="font-semibold">「怎么转」</span>，
                    </p>
                    <p className="text-base text-foreground/80 leading-loose">
                      <span className="font-bold text-amber-700">深层</span>告诉你<span className="font-semibold">「凭什么能持续」</span>。
                    </p>
                    <div className="mt-3 pt-3 border-t border-slate-200">
                      <p className="text-sm text-foreground/60 leading-relaxed">
                        三层合在一起，就是一个完整的组织。缺任何一层，组织都不完整。
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          </div>

        </div>
        </div>

    </section>
  );
}
