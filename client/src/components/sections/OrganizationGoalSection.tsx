/*
 * Design: Organization Goal Section — 组织目标
 * Style: Single large card containing intro text + four nested small cards
 * Position: Between Hero and Definition sections
 */
import {
  Target, Crosshair, Users2, Focus, CheckCircle2,
  Building2, Swords, FolderKanban, FlaskConical,
  CircleDot, BarChart3, Puzzle
} from "lucide-react";
import SectionHeader from "../SectionHeader";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function OrganizationGoalSection() {
  const refHeader = useScrollReveal();
  const refCard = useScrollReveal();

  return (
    <section id="org-goal" className="py-20 bg-background">
      <div className="container mx-auto">

        {/* Section Header */}
        <div ref={refHeader} className="scroll-reveal">
          <SectionHeader
            number="00"
            icon={<Target className="w-5 h-5 text-white" />}
            iconBg="bg-gradient-to-br from-sky-500 to-blue-600"
            title="组织目标"
            subtitle="组织存在的前提：为了实现某个共同目标"
          />
        </div>

        {/* ═══════════════════════════════════════════════
            SINGLE LARGE CARD: 引言区 + 四张小卡片
        ═══════════════════════════════════════════════ */}
        <div ref={refCard} className="scroll-reveal">
          <div className="relative bg-gradient-to-br from-slate-50 via-white to-blue-50/30 rounded-2xl p-6 sm:p-8 pb-10 border border-slate-200/80 shadow-sm">
            {/* Subtle dot texture */}
            <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
              <div className="absolute inset-0 opacity-[0.25]" style={{
                backgroundImage: "radial-gradient(circle, #cbd5e1 1px, transparent 1px)",
                backgroundSize: "28px 28px"
              }} />
            </div>
            {/* Top accent line */}
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-sky-400 via-blue-500 to-teal-400 rounded-t-2xl" />

            <div className="relative">

              {/* ── 引言区：无图标纯文字排版 ── */}
              <div className="mb-6">
                {/* 标签行 */}
                <p className="text-[10px] text-sky-500/70 font-bold tracking-[0.22em] uppercase mb-2"
                  style={{ fontFamily: '"JetBrains Mono", monospace' }}>
                  ORGANIZATIONAL PURPOSE
                </p>

                {/* 主标题 + badge 同行 */}
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-2">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-foreground tracking-tight">
                    为了实现某个<span className="bg-gradient-to-r from-sky-500 to-blue-500 bg-clip-text text-transparent">共同目标</span>
                    <span className="text-slate-400 text-base font-normal ml-2">（组织存在的前提）</span>
                  </h3>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-100/90 border border-sky-200/70 text-xs font-semibold text-sky-700 whitespace-nowrap flex-shrink-0">
                    <Target className="w-3 h-3" />
                    先有目标，才需要组织
                  </span>
                </div>

                {/* 说明文字 */}
                <p className="text-sm text-slate-600 leading-relaxed mb-3">
                  这是组织存在的起点。如果没有<strong className="text-slate-800">"共同目标"</strong>，严格意义上就不会有组织。
                  目标是组织的<strong className="text-foreground font-semibold">起点</strong>，也是组织设计的<strong className="text-foreground font-semibold">原点</strong>。
                </p>

                {/* 小标题 + 分割线 */}
                <div className="flex items-center gap-3">
                  <p className="text-sm font-bold text-slate-700 whitespace-nowrap">以下四个维度帮助你深入理解为什么"共同目标"如此重要</p>
                  <div className="flex-1 h-px bg-gradient-to-r from-sky-300/50 to-transparent" />
                </div>
              </div>

              {/* ── 四张小卡片 ── */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">

                {/* Card 01: 为什么从"目标"开始 */}
                <div className="goal-card rounded-xl bg-sky-50/95 border border-sky-200 p-4 flex flex-col relative">
                  <div className="absolute top-0 left-0 right-0 h-[3px] bg-sky-400 rounded-t-xl" />
                  <div className="flex gap-3 mb-3 pt-1">
                    <div className="w-9 h-9 rounded-lg bg-white shadow-sm flex items-center justify-center flex-shrink-0">
                      <Crosshair className="w-4 h-4 text-sky-500" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-sky-400">01</p>
                      <h4 className="text-sm font-bold text-sky-900">为什么从"目标"开始</h4>
                    </div>
                  </div>
                  <p className="text-xs leading-relaxed text-sky-800/75 mb-3">
                    组织不是自然存在的，它是人为设计出来的<strong className="text-sky-900">工具</strong>。本质上都是为了完成某个目标而形成的协作结构。
                  </p>
                  <div className="mb-3">
                    <p className="text-[10px] font-bold text-sky-500 mb-2 tracking-wide">典型组织形态</p>
                    <div className="grid grid-cols-1 gap-1.5">
                      {[
                        { icon: Building2, text: "公司 → 创造客户价值" },
                        { icon: Swords, text: "军队 → 打赢战争" },
                        { icon: FolderKanban, text: "项目团队 → 完成交付" },
                        { icon: FlaskConical, text: "研发团队 → 开发产品" },
                      ].map((ex, i) => {
                        const ExIcon = ex.icon;
                        return (
                          <div key={i} className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-white/80 border border-sky-100">
                            <ExIcon className="w-3.5 h-3.5 text-sky-400 flex-shrink-0" />
                            <span className="text-[11px] text-sky-800">{ex.text}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                  <div className="mb-3">
                    <p className="text-[10px] font-bold text-red-400 mb-2 tracking-wide">如果没有目标</p>
                    <div className="flex flex-wrap gap-1.5">
                      {["社交群体", "兴趣群体", "松散网络"].map((item, i) => (
                        <span key={i} className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-medium bg-red-50 text-red-600 border border-red-200/60">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="mt-auto space-y-2">
                    <div className="inline-block px-2 py-0.5 rounded-full text-xs font-semibold bg-sky-100 text-sky-700">目标是组织的起点</div>
                    <p className="text-xs font-semibold text-sky-600 flex items-start gap-1 pt-2 border-t border-current/10">
                      <span className="flex-shrink-0">&#10003;</span>
                      <span>先有目标，才需要组织。</span>
                    </p>
                  </div>
                </div>

                {/* Card 02: 为什么强调"共同" */}
                <div className="goal-card rounded-xl bg-blue-50/95 border border-blue-200 p-4 flex flex-col relative">
                  <div className="absolute top-0 left-0 right-0 h-[3px] bg-blue-400 rounded-t-xl" />
                  <div className="flex gap-3 mb-3 pt-1">
                    <div className="w-9 h-9 rounded-lg bg-white shadow-sm flex items-center justify-center flex-shrink-0">
                      <Users2 className="w-4 h-4 text-blue-500" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-blue-400">02</p>
                      <h4 className="text-sm font-bold text-blue-900">为什么强调"共同"</h4>
                    </div>
                  </div>
                  <p className="text-xs leading-relaxed text-blue-800/75 mb-3">
                    如果每个人追求的是不同目标，就会发生：
                  </p>
                  <div className="mb-3">
                    <p className="text-[10px] font-bold text-red-400 mb-2 tracking-wide">没有共同目标的后果</p>
                    <div className="flex flex-wrap gap-1.5">
                      {["① 内耗", "② 推诿", "③ 方向分裂"].map((item, i) => (
                        <span key={i} className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-medium bg-red-50 text-red-600 border border-red-200/60">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="mb-3 p-2.5 rounded-lg bg-white/80 border border-blue-100">
                    <p className="text-[10px] font-bold text-blue-500 mb-1.5 tracking-wide">企业中的典型表现</p>
                    <div className="space-y-1">
                      {["销售追求订单", "生产追求稳定", "财务追求风险控制", "研发追求技术完美"].map((item, i) => (
                        <div key={i} className="flex items-center gap-1.5">
                          <div className="w-1 h-1 rounded-full bg-blue-400" />
                          <span className="text-[11px] text-blue-800">{item}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-2 px-2 py-1 rounded bg-orange-50 border border-orange-200/60">
                      <p className="text-[10px] font-semibold text-orange-700">结果：局部最优 → 整体失效</p>
                    </div>
                  </div>
                  <div className="mt-auto space-y-2">
                    <div className="inline-block px-2 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-700">共同是组织的灵魂</div>
                    <p className="text-xs font-semibold text-blue-600 flex items-start gap-1 pt-2 border-t border-current/10">
                      <span className="flex-shrink-0">&#10003;</span>
                      <span>这就是战略、OKR、KPI存在的原因。</span>
                    </p>
                  </div>
                </div>

                {/* Card 03: 为什么目标必须明确 */}
                <div className="goal-card rounded-xl bg-amber-50/95 border border-amber-200 p-4 flex flex-col relative">
                  <div className="absolute top-0 left-0 right-0 h-[3px] bg-amber-400 rounded-t-xl" />
                  <div className="flex gap-3 mb-3 pt-1">
                    <div className="w-9 h-9 rounded-lg bg-white shadow-sm flex items-center justify-center flex-shrink-0">
                      <Focus className="w-4 h-4 text-amber-500" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-amber-400">03</p>
                      <h4 className="text-sm font-bold text-amber-900">为什么目标必须明确</h4>
                    </div>
                  </div>
                  <p className="text-xs leading-relaxed text-amber-800/75 mb-3">
                    目标如果模糊，组织会出现三个典型问题：
                  </p>
                  <div className="mb-3">
                    <p className="text-[10px] font-bold text-red-400 mb-2 tracking-wide">模糊目标的后果</p>
                    <div className="flex flex-wrap gap-1.5">
                      {["决策无法统一", "协作无法对齐", "绩效无法评价"].map((item, i) => (
                        <span key={i} className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-medium bg-red-50 text-red-600 border border-red-200/60">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="mb-3 space-y-2">
                    <div className="p-2.5 rounded-lg bg-red-50/60 border border-red-200/40">
                      <p className="text-[10px] font-bold text-red-400 mb-1 tracking-wide">无效目标</p>
                      <div className="space-y-0.5">
                        {["\u201c把公司做好\u201d", "\u201c把产品做优秀\u201d"].map((item, i) => (
                          <p key={i} className="text-[11px] text-red-600 line-through opacity-70">{item}</p>
                        ))}
                      </div>
                    </div>
                    <div className="p-2.5 rounded-lg bg-white/80 border border-amber-100">
                      <p className="text-[10px] font-bold text-amber-500 mb-1 tracking-wide">有效目标</p>
                      <div className="space-y-0.5">
                        {["三年进入行业前三", "年收入达到50亿", "客户满意度90%以上"].map((item, i) => (
                          <div key={i} className="flex items-center gap-1.5">
                            <div className="w-1 h-1 rounded-full bg-amber-400" />
                            <span className="text-[11px] text-amber-800">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="mt-auto space-y-2">
                    <div className="inline-block px-2 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-700">明确是执行的前提</div>
                    <p className="text-xs font-semibold text-amber-600 flex items-start gap-1 pt-2 border-t border-current/10">
                      <span className="flex-shrink-0">&#10003;</span>
                      <span>明确的目标才能驱动协同。</span>
                    </p>
                  </div>
                </div>

                {/* Card 04: 结论 */}
                <div className="goal-card rounded-xl bg-teal-50/95 border border-teal-200 p-4 flex flex-col relative">
                  <div className="absolute top-0 left-0 right-0 h-[3px] bg-teal-400 rounded-t-xl" />
                  <div className="flex gap-3 mb-3 pt-1">
                    <div className="w-9 h-9 rounded-lg bg-white shadow-sm flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="w-4 h-4 text-teal-500" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-teal-400">04</p>
                      <h4 className="text-sm font-bold text-teal-900">结论</h4>
                    </div>
                  </div>
                  <div className="mb-4 p-3 rounded-lg bg-gradient-to-br from-teal-100/80 to-emerald-50/60 border border-teal-200/60">
                    <p className="text-sm font-bold text-teal-900 leading-relaxed">
                      目标是组织存在的原因。<br />没有目标，就没有组织设计。
                    </p>
                  </div>
                  <div className="mb-3">
                    <p className="text-[10px] font-bold text-teal-500 mb-2 tracking-wide">核心要点</p>
                    <div className="space-y-1.5">
                      {[
                        "组织是为了实现共同目标而存在",
                        "共同目标统一方向，避免内耗与分裂",
                        "目标必须明确，才能指导行动与评价",
                        "没有目标，就没有组织设计的起点",
                      ].map((item, i) => (
                        <div key={i} className="flex items-start gap-2 px-2.5 py-1.5 rounded-lg bg-white/80 border border-teal-100">
                          <span className="w-4 h-4 rounded-full bg-teal-100 text-teal-600 text-[10px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                            {i + 1}
                          </span>
                          <span className="text-[11px] text-teal-800 leading-relaxed">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="mt-auto space-y-2">
                    <div className="inline-block px-2 py-0.5 rounded-full text-xs font-semibold bg-teal-100 text-teal-700">目标决定组织</div>
                    <p className="text-xs font-semibold text-teal-600 flex items-start gap-1 pt-2 border-t border-current/10">
                      <span className="flex-shrink-0">&#10003;</span>
                      <span>组织的一切设计都应该服务于目标的实现。</span>
                    </p>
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
