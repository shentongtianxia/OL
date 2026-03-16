/*
 * Design: Organization definition section — refactored with standard design system components
 * Structure: Definition (outer frame) → 4 Challenges → 4 Basic Functions → 7 Core Problems
 */
import { useState } from "react";
import {
  BookOpen, Users, Cog, Copy, AlertTriangle, ChevronDown, ChevronUp,
  Puzzle, UserCheck, Link2, Wallet, Scale, ArrowUpCircle, Repeat,
  Layers, UserPlus, GitBranch, TrendingUp
} from "lucide-react";
import SectionHeader from "../SectionHeader";
import { ContentSection, ContentCard, CompactCard, cardThemes } from "../design-system-index";
import { useScrollReveal } from "@/hooks/useScrollReveal";

/* ── Four Reality Challenges ── */
const challenges = [
  {
    icon: Layers, num: "01", title: "事情越来越复杂",
    desc: "客户、产品、项目、工序、协同主体都越来越多，单个人无法独立完成。",
    tag: "复杂度挑战", theme: cardThemes.orange,
  },
  {
    icon: UserPlus, num: "02", title: "参与的人越来越多",
    desc: "人一多，就会出现边界、协同、冲突、决策、信息同步的问题。",
    tag: "规模化挑战", theme: cardThemes.blue,
  },
  {
    icon: GitBranch, num: "03", title: "协作链条越来越长",
    desc: "前端、研发、供应链、制造、品质、交付、售后之间的链条拉长后，靠经验和临时协调很难稳定运行。",
    tag: "协同挑战", theme: cardThemes.teal,
  },
  {
    icon: TrendingUp, num: "04", title: "不能再只靠老板和能人",
    desc: "企业小的时候，可以靠老板盯、靠几个骨干扛；规模一大，没有组织系统，事情就会失控。",
    tag: "系统化挑战", theme: cardThemes.violet,
  },
];

/* ── Four Basic Functions ── */
const fourBasicFunctions = [
  {
    icon: Users, num: "01", title: "分工",
    desc: "把复杂目标拆成不同角色、不同岗位、不同部门分别承担的动作。",
    action: "让复杂问题变得可承接。",
    tag: "分工是组织的起点",
    problems: ["每个人都在做相似的事", "没人专注", "责任重叠", "成本过高"],
    conclusion: "分工不是切碎了就结束，切完之后必须还能再协同回来，否则组织会碎片化。",
    detail: "分工是组织存在的第一个理由。当目标复杂到一个人无法完成时，就需要把任务拆解给不同的人。分工的本质是让复杂问题变得可承接。",
    boundary: "分工只解决'谁做什么'的问题，不解决'怎么配合'的问题。",
    theme: cardThemes.sky,
  },
  {
    icon: Cog, num: "02", title: "协同",
    desc: "不同分工主体围绕共同目标相互配合、衔接、支持和补位的机制与行为。",
    action: "让被拆开的工作重新连起来，形成整体结果。",
    tag: "协同是组织的血脉",
    problems: ["部门墙", "交界处掉事情", "信息断裂", "互相推诿"],
    conclusion: "协同不是喊口号，而是靠接口、规则、节奏、责任和文化来支撑。",
    detail: "协同是分工的必然延伸。分工把任务拆开，协同把结果连回来。没有协同的分工，只会产生碎片。",
    boundary: "协同不等于沟通。沟通是手段，协同是结果。",
    theme: cardThemes.blue,
  },
  {
    icon: Puzzle, num: "03", title: "决策",
    desc: "面对选择、冲突、资源有限、方向判断时，由一定主体形成判断并推动执行的过程。",
    action: "保证组织有方向、有取舍、有统一动作。",
    tag: "决策是组织的节点",
    problems: ["事情拖着不动", "多头拍板", "前后反复", "资源分散"],
    conclusion: "决策不是组织的全部，但它是组织运转中的关键节点。",
    detail: "决策是组织运转中的关键节点。每一次选择、取舍、方向判断，都需要有人拍板、有人执行。",
    boundary: "决策不等于老板说了算。好的决策机制应该让合适的人在合适的层级做出合适的判断。",
    theme: cardThemes.amber,
  },
  {
    icon: Copy, num: "04", title: "复制",
    desc: "把一次成功变成多次成功，把个别人会做的事情变成组织多数人也能做成的事情。",
    action: "让组织从'偶然成功'走向'稳定成功'。",
    tag: "复制是组织成熟的标志",
    problems: ["永远靠能人", "经验沉不下来", "换个人就断", "规模一大就乱"],
    conclusion: "复制能力，是组织成熟的重要标志。",
    detail: "复制是组织成熟的标志。一个组织如果只能靠少数人成功，就永远无法规模化。",
    boundary: "复制不是简单的复制粘贴，而是把成功经验系统化、流程化、可教授化。",
    theme: cardThemes.teal,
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
  const [expandedFunc, setExpandedFunc] = useState<number | null>(null);
  const refHeader = useScrollReveal();
  const refDef = useScrollReveal();
  const refFunctions = useScrollReveal();
  const refProblems = useScrollReveal();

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
          <div className="relative bg-gradient-to-br from-slate-50 via-white to-blue-50/40 rounded-2xl p-6 sm:p-8 overflow-hidden border border-slate-200/80 shadow-sm">
            {/* Subtle dot texture */}
            <div className="absolute inset-0 opacity-[0.35]" style={{
              backgroundImage: "radial-gradient(circle, #cbd5e1 1px, transparent 1px)",
              backgroundSize: "28px 28px"
            }} />
            {/* Top accent line */}
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-primary via-sky-400 to-teal-400 rounded-t-2xl" />

            <div className="relative">
              <p className="text-[10px] text-primary/50 font-bold tracking-[0.15em] uppercase mb-3"
                style={{ fontFamily: '"JetBrains Mono", monospace' }}>
                CORE DEFINITION
              </p>
              <p className="text-lg sm:text-xl font-bold text-slate-800 leading-relaxed mb-2">
                组织，是为了实现<span className="text-primary font-extrabold">共同目标</span>，把人、职责、权力、流程、资源、机制连接起来的一套<span className="text-primary font-extrabold">协同系统</span>。
              </p>
              <p className="text-sm text-slate-500 leading-relaxed mb-8">
                它不是一张架构图，不是一套制度文件，也不是一个部门名称。它是一个让一群人能够高效协作、持续产出结果的系统。
              </p>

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

              {/* Four challenge cards — using standard ContentCard */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
                {challenges.map((c, i) => (
                  <ContentCard
                    key={i}
                    icon={c.icon}
                    num={c.num}
                    title={c.title}
                    desc={c.desc}
                    tag={c.tag}
                    theme={c.theme}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ═══════════════════════════════════════════════
            PART 2: 组织最底层的四个基本作用 — using ContentSection
        ═══════════════════════════════════════════════ */}
        <div ref={refFunctions} className="scroll-reveal mb-12">
          <ContentSection
            icon={<Layers className="w-6 h-6 text-white" />}
            iconGradient="from-primary via-blue-500 to-sky-500"
            iconShadow="shadow-primary/20"
            iconRing="ring-primary/10"
            label="FUNDAMENTAL FUNCTIONS"
            title={<>组织最底层的<span className="bg-gradient-to-r from-primary to-sky-500 bg-clip-text text-transparent">四个基本作用</span></>}
            subtitle={<>这四个知识点，是整个组织理论的<strong className="text-foreground font-semibold">最小公约数</strong>，应该在全景图里作为"组织的底层作用"明确呈现。</>}
            accentLine="from-sky-400 via-blue-500 to-teal-400"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              {fourBasicFunctions.map((func, i) => (
                <ContentCard
                  key={i}
                  icon={func.icon}
                  num={func.num}
                  title={func.title}
                  desc={func.desc}
                  action={func.action}
                  tag={func.tag}
                  problems={func.problems}
                  conclusion={func.conclusion}
                  detail={func.detail}
                  boundary={func.boundary}
                  expanded={expandedFunc === i}
                  onToggle={() => setExpandedFunc(expandedFunc === i ? null : i)}
                  theme={func.theme}
                />
              ))}
            </div>
          </ContentSection>
        </div>

        {/* ═══════════════════════════════════════════════
            PART 3: 组织要解决的七个核心问题 — using ContentSection + CompactCard
        ═══════════════════════════════════════════════ */}
        <div ref={refProblems} className="scroll-reveal mb-12">
          <ContentSection
            icon={<AlertTriangle className="w-6 h-6 text-white" />}
            iconGradient="from-amber-400 via-orange-500 to-amber-600"
            iconShadow="shadow-amber-500/20"
            iconRing="ring-amber-400/10"
            label="CORE PROBLEMS"
            labelColor="text-amber-500/60"
            title={<>所以组织是为了<span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">解决什么</span>？</>}
            subtitle={<>组织本质上是为了解决以下<strong className="text-amber-600 font-semibold">七个问题</strong>，这七个问题就是组织存在的<strong className="text-foreground font-semibold">现实意义</strong>。</>}
            accentLine="from-amber-400 via-orange-400 to-amber-300"
            bgTail="to-amber-50/20"
            dividerGradient="from-amber-400/20 via-orange-400/20"
            dotTexture={false}
          >
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
              {sevenProblems.map((p, i) => (
                <CompactCard
                  key={i}
                  icon={p.icon}
                  num={i + 1}
                  text={p.text}
                  sub={p.sub}
                />
              ))}
            </div>

            <div className="hidden lg:flex items-center justify-center mt-4 gap-1">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
              <span className="text-[10px] text-primary/40 font-semibold tracking-wider px-3"
                style={{ fontFamily: '"JetBrains Mono", monospace' }}>
                ORGANIZATION EXISTS TO SOLVE THESE
              </span>
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
            </div>
          </ContentSection>
        </div>

      </div>
    </section>
  );
}
