/*
 * Design: Organization definition section — SSEP enterprise style
 * Structure: Definition (outer frame) → 4 Challenges (icon-left text-right) → 4 Basic Functions → 7 Core Problems → Synergy Diagram
 */
import { useState } from "react";
import {
  BookOpen, Users, Cog, Copy, AlertTriangle, ChevronDown, ChevronUp,
  Puzzle, UserCheck, Link2, Wallet, Scale, ArrowUpCircle, Repeat,
  Layers, UserPlus, GitBranch, TrendingUp
} from "lucide-react";
import SectionHeader from "../SectionHeader";
import SynergyDiagram from "../SynergyDiagram";
import { useScrollReveal } from "@/hooks/useScrollReveal";

/* ── Four Reality Challenges ── */
const challenges = [
  {
    icon: Layers,
    num: "01",
    title: "事情越来越复杂",
    desc: "客户、产品、项目、工序、协同主体都越来越多，单个人无法独立完成。",
    tag: "复杂度挑战",
    accent: "#f97316",
    cardBg: "bg-orange-50/95",
    borderColor: "border-orange-200",
    borderTop: "border-t-orange-400",
    iconBg: "bg-white shadow-sm",
    iconColor: "text-orange-500",
    tagBg: "bg-orange-100 text-orange-700",
    numColor: "text-orange-400",
    titleColor: "text-orange-900",
    descColor: "text-orange-800/70",
  },
  {
    icon: UserPlus,
    num: "02",
    title: "参与的人越来越多",
    desc: "人一多，就会出现边界、协同、冲突、决策、信息同步的问题。",
    tag: "规模化挑战",
    accent: "#3b82f6",
    cardBg: "bg-blue-50/95",
    borderColor: "border-blue-200",
    borderTop: "border-t-blue-400",
    iconBg: "bg-white shadow-sm",
    iconColor: "text-blue-500",
    tagBg: "bg-blue-100 text-blue-700",
    numColor: "text-blue-400",
    titleColor: "text-blue-900",
    descColor: "text-blue-800/70",
  },
  {
    icon: GitBranch,
    num: "03",
    title: "协作链条越来越长",
    desc: "前端、研发、供应链、制造、品质、交付、售后之间的链条拉长后，靠经验和临时协调很难稳定运行。",
    tag: "协同挑战",
    accent: "#14b8a6",
    cardBg: "bg-teal-50/95",
    borderColor: "border-teal-200",
    borderTop: "border-t-teal-400",
    iconBg: "bg-white shadow-sm",
    iconColor: "text-teal-500",
    tagBg: "bg-teal-100 text-teal-700",
    numColor: "text-teal-400",
    titleColor: "text-teal-900",
    descColor: "text-teal-800/70",
  },
  {
    icon: TrendingUp,
    num: "04",
    title: "不能再只靠老板和能人",
    desc: "企业小的时候，可以靠老板盯、靠几个骨干扛；规模一大，没有组织系统，事情就会失控。",
    tag: "系统化挑战",
    accent: "#8b5cf6",
    cardBg: "bg-violet-50/95",
    borderColor: "border-violet-200",
    borderTop: "border-t-violet-400",
    iconBg: "bg-white shadow-sm",
    iconColor: "text-violet-500",
    tagBg: "bg-violet-100 text-violet-700",
    numColor: "text-violet-400",
    titleColor: "text-violet-900",
    descColor: "text-violet-800/70",
  },
];

/* ── Four Basic Functions ── */
const fourBasicFunctions = [
  {
    icon: Users,
    num: "01",
    title: "分工",
    desc: "把复杂目标拆成不同角色、不同岗位、不同部门分别承担的动作。",
    action: "让复杂问题变得可承接。",
    tag: "分工是组织的起点",
    problems: ["每个人都在做相似的事", "没人专注", "责任重叠", "成本过高"],
    conclusion: "分工不是切碎了就结束，切完之后必须还能再协同回来，否则组织会碎片化。",
    cardBg: "bg-sky-50/95",
    borderColor: "border-sky-200",
    borderTop: "border-t-sky-400",
    iconBg: "bg-white shadow-sm",
    iconColor: "text-sky-500",
    tagBg: "bg-sky-100 text-sky-700",
    numColor: "text-sky-400",
    titleColor: "text-sky-900",
    descColor: "text-sky-800/75",
    checkColor: "text-sky-600",
  },
  {
    icon: Cog,
    num: "02",
    title: "协同",
    desc: "不同分工主体围绕共同目标相互配合、衔接、支持和补位的机制与行为。",
    action: "让被拆开的工作重新连起来，形成整体结果。",
    tag: "协同是组织的血脉",
    problems: ["部门墙", "交界处掉事情", "信息断裂", "互相推诿"],
    conclusion: "协同不是喊口号，而是靠接口、规则、节奏、责任和文化来支撑。",
    cardBg: "bg-blue-50/95",
    borderColor: "border-blue-200",
    borderTop: "border-t-blue-400",
    iconBg: "bg-white shadow-sm",
    iconColor: "text-blue-500",
    tagBg: "bg-blue-100 text-blue-700",
    numColor: "text-blue-400",
    titleColor: "text-blue-900",
    descColor: "text-blue-800/75",
    checkColor: "text-blue-600",
  },
  {
    icon: Puzzle,
    num: "03",
    title: "决策",
    desc: "面对选择、冲突、资源有限、方向判断时，由一定主体形成判断并推动执行的过程。",
    action: "保证组织有方向、有取舍、有统一动作。",
    tag: "决策是组织的节点",
    problems: ["事情拖着不动", "多头拍板", "前后反复", "资源分散"],
    conclusion: "决策不是组织的全部，但它是组织运转中的关键节点。",
    cardBg: "bg-amber-50/95",
    borderColor: "border-amber-200",
    borderTop: "border-t-amber-400",
    iconBg: "bg-white shadow-sm",
    iconColor: "text-amber-500",
    tagBg: "bg-amber-100 text-amber-700",
    numColor: "text-amber-400",
    titleColor: "text-amber-900",
    descColor: "text-amber-800/75",
    checkColor: "text-amber-600",
  },
  {
    icon: Copy,
    num: "04",
    title: "复制",
    desc: "把一次成功变成多次成功，把个别人会做的事情变成组织多数人也能做成的事情。",
    action: "让组织从'偶然成功'走向'稳定成功'。",
    tag: "复制是组织成熟的标志",
    problems: ["永远靠能人", "经验沉不下来", "换个人就断", "规模一大就乱"],
    conclusion: "复制能力，是组织成熟的重要标志。",
    cardBg: "bg-teal-50/95",
    borderColor: "border-teal-200",
    borderTop: "border-t-teal-400",
    iconBg: "bg-white shadow-sm",
    iconColor: "text-teal-500",
    tagBg: "bg-teal-100 text-teal-700",
    numColor: "text-teal-400",
    titleColor: "text-teal-900",
    descColor: "text-teal-800/75",
    checkColor: "text-teal-600",
  },
];

/* ── Seven Core Problems ── */
const sevenProblems = [
  { icon: UserCheck, text: "谁做什么", sub: "明确分工" },
  { icon: AlertTriangle, text: "谁对结果负责", sub: "责任归属" },
  { icon: Link2, text: "不同环节怎么衔接", sub: "流程协同" },
  { icon: Wallet, text: "资源怎么配置", sub: "资源分配" },
  { icon: Scale, text: "决策怎么形成", sub: "决策机制" },
  { icon: ArrowUpCircle, text: "问题怎么升级", sub: "升级通道" },
  { icon: Repeat, text: "成功经验怎么复制", sub: "能力复制" },
];

export default function DefinitionSection() {
  const refHeader = useScrollReveal();
  const refDef = useScrollReveal();
  const refFunctions = useScrollReveal();
  const refProblems = useScrollReveal();
  const refDiagram = useScrollReveal();

  return (
    <section id="definition" className="py-20 bg-background">
      <div className="container mx-auto">

        {/* Section Header */}
        <div ref={refHeader} className="scroll-reveal">
          <SectionHeader
            number="01"
            icon={<BookOpen className="w-5 h-5 text-white" />}
            iconBg="bg-primary"
            title="组织定义"
            subtitle="理解组织的起点：组织是什么，为什么需要组织，组织的基本作用"
          />
        </div>

        {/* ═══════════════════════════════════════════════
            PART 1: 组织定义大框架 + 内嵌四个挑战卡片
        ═══════════════════════════════════════════════ */}
        <div ref={refDef} className="scroll-reveal mb-12">
          {/* Outer definition frame — light style */}
          <div className="relative bg-gradient-to-br from-slate-50 via-white to-blue-50/40 rounded-2xl p-6 sm:p-8 overflow-hidden border border-slate-200/80 shadow-sm">
            {/* Subtle dot texture */}
            <div className="absolute inset-0 opacity-[0.35]" style={{
              backgroundImage: "radial-gradient(circle, #cbd5e1 1px, transparent 1px)",
              backgroundSize: "28px 28px"
            }} />
            {/* Top accent line */}
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-primary via-sky-400 to-teal-400 rounded-t-2xl" />

            <div className="relative">
              {/* DEFINITION label */}
              <p className="text-[10px] text-primary/50 font-bold tracking-[0.15em] uppercase mb-3"
                style={{ fontFamily: '"JetBrains Mono", monospace' }}>
                CORE DEFINITION
              </p>

              {/* Definition text — main statement */}
              <p className="text-lg sm:text-xl font-bold text-slate-800 leading-relaxed mb-2">
                组织，是为了实现<span className="text-primary font-extrabold">共同目标</span>，把人、职责、权力、流程、资源、机制连接起来的一套<span className="text-primary font-extrabold">协同系统</span>。
              </p>
              <p className="text-sm text-slate-500 leading-relaxed mb-8">
                它不是一张架构图，不是一套制度文件，也不是一个部门名称。它是一个让一群人能够高效协作、持续产出结果的系统。
              </p>

              {/* Divider with sub-heading — beautified with keywords and icons */}
              <div className="mb-6 flex items-center gap-3">
                <div className="hidden sm:flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 flex-shrink-0">
                  <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <p className="text-base sm:text-lg font-bold leading-relaxed">
                  当<span className="text-primary font-extrabold">目标越来越复杂</span>时，就会出现<span className="text-orange-500 font-extrabold">四个现实挑战</span>：
                </p>
              </div>

              {/* Four challenge cards — light style, icon left, text right */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
                {challenges.map((c, i) => {
                  const Icon = c.icon;
                  return (
                    <div key={i} className={`rounded-xl border-2 ${c.cardBg} ${c.borderColor} p-4 transition-all duration-300 hover:shadow-md hover:-translate-y-0.5`}>
                      <div className={`h-1 ${c.borderTop} rounded-full mb-3`} />
                      <div className="flex gap-3 mb-2">
                        <div className={`w-8 h-8 rounded-lg ${c.iconBg} flex items-center justify-center flex-shrink-0`}>
                          <Icon className={`w-4 h-4 ${c.iconColor}`} />
                        </div>
                        <div>
                          <p className={`text-xs font-bold ${c.numColor}`}>{c.num}</p>
                          <h4 className={`text-sm font-bold ${c.titleColor}`}>{c.title}</h4>
                        </div>
                      </div>
                      <p className={`text-xs leading-relaxed ${c.descColor} mb-3`}>{c.desc}</p>
                      <div className={`inline-block px-2 py-1 rounded-full text-xs font-semibold ${c.tagBg}`}>{c.tag}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* ═══════════════════════════════════════════════
            PART 2: 组织最底层的四个基本作用
        ═══════════════════════════════════════════════ */}
        <div ref={refFunctions} className="scroll-reveal mb-12">
          {/* ── Outer large card wrapping all four basic functions ── */}
          <div className="relative bg-gradient-to-br from-slate-50 via-white to-blue-50/30 rounded-2xl p-6 sm:p-8 pb-10 border border-slate-200/80 shadow-sm">
            {/* Subtle dot texture — clipped to container */}
            <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
              <div className="absolute inset-0 opacity-[0.25]" style={{
                backgroundImage: "radial-gradient(circle, #cbd5e1 1px, transparent 1px)",
                backgroundSize: "28px 28px"
              }} />
            </div>
            {/* Top accent line */}
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-sky-400 via-blue-500 to-teal-400 rounded-t-2xl" />

            <div className="relative">
              {/* Beautified section title — more prominent and refined */}
              <div className="mb-6">
                <div className="flex items-center gap-4 mb-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary via-blue-500 to-sky-500 flex items-center justify-center shadow-lg shadow-primary/20 ring-4 ring-primary/10">
                    <Layers className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-[10px] text-primary/50 font-bold tracking-[0.2em] uppercase mb-1" style={{ fontFamily: '"JetBrains Mono", monospace' }}>FUNDAMENTAL FUNCTIONS</p>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-foreground tracking-tight">组织最底层的<span className="bg-gradient-to-r from-primary to-sky-500 bg-clip-text text-transparent">四个基本作用</span></h3>
                  </div>
                </div>
                <div className="pl-16">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    这四个知识点，是整个组织理论的<strong className="text-foreground font-semibold">最小公约数</strong>，应该在全景图里作为"组织的底层作用"明确呈现。
                  </p>
                  <div className="mt-3 h-px bg-gradient-to-r from-primary/20 via-sky-400/20 to-transparent w-2/3" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                {fourBasicFunctions.map((func, i) => {
                  const Icon = func.icon;
                  return (
                    <div key={i} className={`func-card rounded-xl ${func.cardBg} border ${func.borderColor} p-4 flex flex-col relative`}>
                      {/* Colored top accent bar */}
                      <div className={`absolute top-0 left-0 right-0 h-[3px] ${func.borderTop}`} />
                      {/* Icon + num + title */}
                      <div className="flex gap-3 mb-3 pt-1">
                        <div className={`w-9 h-9 rounded-lg ${func.iconBg} flex items-center justify-center flex-shrink-0`}>
                          <Icon className={`w-4 h-4 ${func.iconColor}`} />
                        </div>
                        <div>
                          <p className={`text-xs font-bold ${func.numColor}`}>{func.num}</p>
                          <h4 className={`text-sm font-bold ${func.titleColor}`}>{func.title}</h4>
                        </div>
                      </div>

                      {/* Definition */}
                      <p className={`text-xs leading-relaxed ${func.descColor} mb-2`}>{func.desc}</p>

                      {/* Action */}
                      <p className={`text-xs leading-relaxed ${func.descColor} mb-3`}>
                        <span className="font-semibold">作用：</span>{func.action}
                      </p>

                      {/* Problems — red capsule tags, compact inline */}
                      <div className="mb-3">
                        <p className="text-[10px] font-bold text-red-400 mb-2 tracking-wide">如果没有</p>
                        <div className="flex flex-wrap gap-1.5">
                          {func.problems.map((p, pi) => (
                            <span key={pi} className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-medium bg-red-50 text-red-600 border border-red-200/60">
                              {p}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Tag badge + conclusion */}
                      <div className="mt-auto space-y-2">
                        <div className={`inline-block px-2 py-0.5 rounded-full text-xs font-semibold ${func.tagBg}`}>{func.tag}</div>
                        <p className={`text-xs font-semibold ${func.checkColor} flex items-start gap-1 pt-2 border-t border-current/10`}>
                          <span className="flex-shrink-0">✓</span>
                          <span>{func.conclusion}</span>
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* ═══════════════════════════════════════════════
            PART 3: 组织要解决的七个核心问题
        ═══════════════════════════════════════════════ */}
        <div ref={refProblems} className="scroll-reveal mb-12">
          <div className="bg-gradient-to-b from-primary/[0.03] to-transparent border border-primary/10 rounded-2xl p-6 sm:p-8">
            {/* Beautified Header — more prominent and refined */}
            <div className="mb-6">
              <div className="flex items-center gap-4 mb-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 via-orange-500 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-500/20 ring-4 ring-amber-400/10">
                  <AlertTriangle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-[10px] text-amber-500/60 font-bold tracking-[0.2em] uppercase mb-1" style={{ fontFamily: '"JetBrains Mono", monospace' }}>CORE PROBLEMS</p>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-foreground tracking-tight">所以组织是为了<span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">解决什么</span>？</h3>
                </div>
              </div>
              <div className="pl-16">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  组织本质上是为了解决以下<strong className="text-amber-600 font-semibold">七个问题</strong>，这七个问题就是组织存在的<strong className="text-foreground font-semibold">现实意义</strong>。
                </p>
                <div className="mt-3 h-px bg-gradient-to-r from-amber-400/20 via-orange-400/20 to-transparent w-2/3" />
              </div>
            </div>

            {/* Seven problems */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
              {sevenProblems.map((p, i) => {
                const Icon = p.icon;
                return (
                  <div
                    key={i}
                    className="problem-card group relative flex flex-col items-center text-center p-5 rounded-xl bg-gradient-to-b from-blue-50/80 via-white to-slate-50/50 border border-blue-200/60 cursor-default"
                  >
                    {/* Subtle top accent line */}
                    <div className="absolute top-0 left-3 right-3 h-[2px] rounded-full bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
                    <span className="absolute -top-2.5 -right-1.5 w-6 h-6 rounded-full bg-gradient-to-br from-primary to-blue-600 text-white text-[10px] font-bold flex items-center justify-center shadow-md ring-2 ring-white">
                      {i + 1}
                    </span>
                    <div className="problem-icon-wrap w-10 h-10 rounded-xl bg-primary/8 flex items-center justify-center mb-2.5 transition-all duration-300">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <p className="text-xs font-bold text-foreground leading-tight mb-1">{p.text}</p>
                    <p className="text-[10px] text-muted-foreground/70 font-medium">{p.sub}</p>
                  </div>
                );
              })}
            </div>

            <div className="hidden lg:flex items-center justify-center mt-4 gap-1">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
              <span className="text-[10px] text-primary/40 font-semibold tracking-wider px-3"
                style={{ fontFamily: '"JetBrains Mono", monospace' }}>
                ORGANIZATION EXISTS TO SOLVE THESE
              </span>
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
            </div>
          </div>
        </div>

        {/* ═══════════════════════════════════════════════
            PART 4: 协同系统动态图
        ═══════════════════════════════════════════════ */}
        <div ref={refDiagram} className="scroll-reveal mb-14">
          <div className="bg-gradient-to-b from-slate-50/80 to-white border border-border/50 rounded-2xl p-6 sm:p-8">
            <div className="text-center mb-2">
              <h3 className="text-base font-bold text-foreground">协同系统全景</h3>
              <p className="text-xs text-muted-foreground mt-1">
                六大要素围绕共同目标联动运转，悬停查看各要素详情
              </p>
            </div>
            <SynergyDiagram />
          </div>
        </div>

      </div>
    </section>
  );
}
