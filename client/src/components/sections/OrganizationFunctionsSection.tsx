/*
 * Design: Organization Functions Section
 * 放在 DefinitionSection 和 ThreeLayersSection 之间
 * Layout:
 *   Row 1: 组织核心功能（左）组织设计目标（右）— 等高
 *   Row 2: 好的组织（左）差的组织（右）— 等高
 *   Row 3: 组织最该抓哪几件事（全宽）
 */
import { Zap, CheckCircle2, XCircle, Compass, Target, Copy, TrendingUp, GitBranch, BarChart3, Shield, Clock, AlertTriangle, Users, Crosshair, Link2, ArrowUpCircle } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

/* ─── 数据 ─── */

const coreFunctions = [
  {
    num: "1",
    title: "把目标变成可执行动作",
    icon: Target,
    color: "blue",
    items: ["部门任务", "岗位任务", "项目任务", "节点任务"],
    desc: "战略目标很抽象，组织要把它拆成可落地的动作。",
  },
  {
    num: "2",
    title: "把复杂问题拆开",
    icon: GitBranch,
    color: "teal",
    items: ["客户沟通", "技术方案", "打样验证", "采购齐套", "生产试制", "品质承接", "售后闭环"],
    desc: "组织就是把复杂系统拆开，再连起来。",
  },
  {
    num: "3",
    title: "降低内耗",
    icon: AlertTriangle,
    color: "amber",
    items: ["重复劳动", "信息断层", "责任推诿", "临时救火", "决策反复"],
    desc: "好的组织能降低这些损耗。",
  },
  {
    num: "4",
    title: "提升响应速度",
    icon: Zap,
    color: "sky",
    items: ["出问题找谁", "谁能决策", "哪个节点不能跳", "异常如何快速升级"],
    desc: "好组织会提升速度，差组织才会拖慢速度。",
  },
  {
    num: "5",
    title: "形成复制能力",
    icon: Copy,
    color: "violet",
    items: ["客户能按逻辑稳定导入", "项目不用老板天天盯也能推进", "成功经验可被系统化传承"],
    desc: "真正强的组织，不是偶尔做成一次，而是能反复做成。",
  },
  {
    num: "6",
    title: "支撑人才成长",
    icon: TrendingUp,
    color: "indigo",
    items: ["明确责任", "完整任务", "反馈机制", "足够授权", "复盘机会"],
    desc: "组织不仅是做事系统，也是育人系统。",
  },
];

const goodOrgFeatures = [
  { num: "1", title: "目标清楚", desc: "大家知道为什么而战，不是天天忙但不知道在忙什么。" },
  { num: "2", title: "责任清楚", desc: "每件关键事情都有明确主导人，不会多人参与、无人买单。" },
  { num: "3", title: "协同顺畅", desc: "跨部门工作不是天天扯皮，而是有接口、有节奏、有升级路径。" },
  { num: "4", title: "决策有效", desc: "该谁拍板很清楚，不会层层等待，也不会多人反复否决。" },
  { num: "5", title: "流程适度", desc: "既不混乱，也不过度官僚。关键节点被控制，但不制造无谓动作。" },
  { num: "6", title: "人岗匹配", desc: "岗位要求和人员能力比较匹配，不会长期「高岗低配」或「低岗高配」。" },
  { num: "7", title: "能持续复制", desc: "不是靠个别英雄，而是多数项目、客户、任务都能较稳定地推进。" },
];

const badOrgFeatures = [
  { num: "1", title: "战略很多，主次不清", desc: "什么都想做，最后资源平均摊，哪个都做不透。" },
  { num: "2", title: "结构复杂，责任模糊", desc: "部门很多、岗位很多、会议很多，但出了问题找不到第一责任人。" },
  { num: "3", title: "靠老板驱动", desc: "离开老板催、盯、拍板，组织就不动。" },
  { num: "4", title: "跨部门靠关系", desc: "熟人之间能推，陌生部门就推不动，没有机制保障。" },
  { num: "5", title: "流程是阻碍", desc: "层层审批、重复签字、节点不增值，只增加时间成本。" },
  { num: "6", title: "结果导向弱", desc: "大家更关心「我有没有做动作」，而不是「最终结果有没有出来」。" },
  { num: "7", title: "好人才待不住", desc: "真正愿意负责、愿意做结果的人，长期处在推不动、扯不清的环境里，就会失望。" },
];

const designGoals = [
  { num: "1", title: "设计目标承接路径", desc: "战略目标怎么一路拆到部门、岗位、项目。", icon: Target },
  { num: "2", title: "设计权责边界", desc: "哪些事谁主导，哪些事谁协助，哪些事谁拍板。", icon: Shield },
  { num: "3", title: "设计协同关系", desc: "前后端怎么衔接，跨部门怎么配合，问题怎么升级。", icon: GitBranch },
  { num: "4", title: "设计资源配置", desc: "关键目标优先给谁资源，哪个板块先配人，哪个先试点。", icon: BarChart3 },
  { num: "5", title: "设计运行节奏", desc: "日、周、月、季度分别看什么会、看什么数据、做什么决策。", icon: Clock },
  { num: "6", title: "设计人才成长通道", desc: "哪些岗位是培养岗，哪些岗位是经营岗，谁从哪里成长上来。", icon: TrendingUp },
];

const priorityItems = [
  { num: "①", title: "目标是否聚焦", desc: "是不是主次不清、什么都想干。", icon: Crosshair, color: "blue" },
  { num: "②", title: "关键事项是否有唯一责任人", desc: "尤其是跨部门事项，不能多人参与、无人负责。", icon: Users, color: "teal" },
  { num: "③", title: "主导与协助是否清楚", desc: "不清楚就一定扯皮。", icon: Shield, color: "amber" },
  { num: "④", title: "关键流程是否打通", desc: "从客户、研发、供应链、制造、质量到交付，是否真能串起来。", icon: Link2, color: "sky" },
  { num: "⑤", title: "决策与升级机制是否清楚", desc: "出了异常，谁能拍板，谁来推动。", icon: ArrowUpCircle, color: "violet" },
  { num: "⑥", title: "干部是否具备 owning 意识", desc: "有没有真正对结果负责的人，而不只是协调和汇报的人。", icon: TrendingUp, color: "indigo" },
];

const colorMap: Record<string, { bg: string; text: string; border: string; badge: string }> = {
  blue:   { bg: "bg-blue-50",   text: "text-blue-700",   border: "border-blue-200",   badge: "bg-blue-100 text-blue-700" },
  teal:   { bg: "bg-teal-50",   text: "text-teal-700",   border: "border-teal-200",   badge: "bg-teal-100 text-teal-700" },
  amber:  { bg: "bg-amber-50",  text: "text-amber-700",  border: "border-amber-200",  badge: "bg-amber-100 text-amber-700" },
  sky:    { bg: "bg-sky-50",    text: "text-sky-700",    border: "border-sky-200",    badge: "bg-sky-100 text-sky-700" },
  violet: { bg: "bg-violet-50", text: "text-violet-700", border: "border-violet-200", badge: "bg-violet-100 text-violet-700" },
  indigo: { bg: "bg-indigo-50", text: "text-indigo-700", border: "border-indigo-200", badge: "bg-indigo-100 text-indigo-700" },
};

export default function OrganizationFunctionsSection() {
  const ref1 = useScrollReveal();
  const ref2 = useScrollReveal();
  const ref3 = useScrollReveal();

  return (
    <section id="org-functions" className="py-16 bg-muted/20">
      <div className="container mx-auto flex flex-col gap-4">

        {/* ══ Row 1: 组织核心功能（左）组织设计目标（右）等高 ══ */}
        <div ref={ref1} className="scroll-reveal grid grid-cols-1 lg:grid-cols-2 gap-4">

          {/* 组织核心功能 */}
          <div className="bg-white rounded-xl border border-border overflow-hidden shadow-sm flex flex-col">
            <div className="h-1 bg-gradient-to-r from-blue-400 via-teal-500 to-indigo-500" />
            <div className="p-5 lg:p-6 flex flex-col flex-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center shrink-0">
                  <Zap className="w-4.5 h-4.5 text-white" />
                </div>
                <div>
                  <div className="flex items-center gap-2.5 mb-0.5">
                    <h3 className="text-lg font-bold text-foreground">组织最核心的几个功能</h3>
                    <span className="px-2 py-0.5 rounded text-[10px] font-semibold text-blue-600 bg-blue-50 border border-blue-100">功能清单</span>
                  </div>
                  <p className="text-sm text-muted-foreground">组织不是摆设，它至少承担 <span className="text-blue-600 font-semibold">6 个核心功能</span></p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 flex-1">
                {coreFunctions.map((fn) => {
                  const c = colorMap[fn.color];
                  const Icon = fn.icon;
                  return (
                    <div key={fn.num} className={`rounded-lg border ${c.border} ${c.bg} p-3`}>
                      <div className="flex items-center gap-2 mb-2">
                        <div className={`w-6 h-6 rounded-md ${c.badge} flex items-center justify-center shrink-0`}>
                          <Icon className="w-3.5 h-3.5" />
                        </div>
                        <span className={`text-xs font-bold ${c.text}`}>{fn.num}. {fn.title}</span>
                      </div>
                      <div className="flex flex-wrap gap-1 mb-1.5">
                        {fn.items.map((item) => (
                          <span key={item} className={`text-[10px] px-1.5 py-0.5 rounded ${c.badge} font-medium`}>
                            {item}
                          </span>
                        ))}
                      </div>
                      <p className="text-[11px] text-muted-foreground leading-relaxed">{fn.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 组织设计目标 */}
          <div className="bg-white rounded-xl border border-border overflow-hidden shadow-sm flex flex-col">
            <div className="h-1 bg-gradient-to-r from-violet-400 via-purple-500 to-blue-500" />
            <div className="p-5 lg:p-6 flex flex-col flex-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-violet-400 to-blue-500 flex items-center justify-center shrink-0">
                  <Compass className="w-4.5 h-4.5 text-white" />
                </div>
                <div>
                  <div className="flex items-center gap-2.5 mb-0.5">
                    <h3 className="text-lg font-bold text-foreground">组织设计到底在设计什么</h3>
                    <span className="px-2 py-0.5 rounded text-[10px] font-semibold text-violet-600 bg-violet-50 border border-violet-100">设计目标</span>
                  </div>
                  <p className="text-sm text-muted-foreground">组织设计本质上是在设计 <span className="text-violet-600 font-semibold">6 件事</span></p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 flex-1">
                {designGoals.map((g) => {
                  const Icon = g.icon;
                  return (
                    <div key={g.num} className="rounded-lg border border-violet-100 bg-violet-50/50 p-3">
                      <div className="flex items-center gap-2 mb-1.5">
                        <div className="w-6 h-6 rounded-md bg-violet-100 text-violet-600 flex items-center justify-center shrink-0">
                          <Icon className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-xs font-bold text-violet-800">{g.num}. {g.title}</span>
                      </div>
                      <p className="text-[11px] text-muted-foreground leading-relaxed">{g.desc}</p>
                    </div>
                  );
                })}
              </div>
              <div className="mt-3 p-3 rounded-lg bg-violet-50 border border-violet-200">
                <p className="text-xs text-violet-700 font-medium text-center">
                  组织设计不是画架构图，而是系统性地设计这 6 条路径，让组织能够自运转、可复制、持续产出结果。
                </p>
              </div>
            </div>
          </div>

        </div>{/* end Row 1 */}

        {/* ══ Row 2: 好的组织（左）差的组织（右）等高 ══ */}
        <div ref={ref2} className="scroll-reveal grid grid-cols-1 lg:grid-cols-2 gap-4">

          {/* 好的组织 */}
          <div className="bg-white rounded-xl border border-border overflow-hidden shadow-sm flex flex-col">
            <div className="h-1 bg-gradient-to-r from-emerald-400 via-green-500 to-teal-400" />
            <div className="p-5 lg:p-6 flex flex-col flex-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-4.5 h-4.5 text-white" />
                </div>
                <div>
                  <div className="flex items-center gap-2.5 mb-0.5">
                    <h3 className="text-lg font-bold text-foreground">什么叫好的组织</h3>
                    <span className="px-2 py-0.5 rounded text-[10px] font-semibold text-emerald-600 bg-emerald-50 border border-emerald-100">7 个特征</span>
                  </div>
                  <p className="text-sm text-muted-foreground">好的组织，不是人多，不是架构复杂，不是制度厚</p>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-2 flex-1">
                {goodOrgFeatures.map((f) => (
                  <div key={f.num} className="flex items-start gap-2.5 p-2.5 rounded-lg bg-emerald-50/60 border border-emerald-100">
                    <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">{f.num}</span>
                    <div className="min-w-0">
                      <span className="text-sm font-semibold text-emerald-800">{f.title}</span>
                      <span className="text-xs text-muted-foreground ml-1.5">{f.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 差的组织 */}
          <div className="bg-white rounded-xl border border-border overflow-hidden shadow-sm flex flex-col">
            <div className="h-1 bg-gradient-to-r from-red-400 via-orange-400 to-red-500" />
            <div className="p-5 lg:p-6 flex flex-col flex-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-red-400 to-orange-500 flex items-center justify-center shrink-0">
                  <XCircle className="w-4.5 h-4.5 text-white" />
                </div>
                <div>
                  <div className="flex items-center gap-2.5 mb-0.5">
                    <h3 className="text-lg font-bold text-foreground">什么叫差的组织</h3>
                    <span className="px-2 py-0.5 rounded text-[10px] font-semibold text-red-600 bg-red-50 border border-red-100">典型问题</span>
                  </div>
                  <p className="text-sm text-muted-foreground">差的组织有一些<span className="text-red-600 font-semibold">典型特征</span></p>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-2 flex-1">
                {badOrgFeatures.map((f) => (
                  <div key={f.num} className="flex items-start gap-2.5 p-2.5 rounded-lg bg-red-50/60 border border-red-100">
                    <span className="w-5 h-5 rounded-full bg-red-100 text-red-600 text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">{f.num}</span>
                    <div className="min-w-0">
                      <span className="text-sm font-semibold text-red-800">{f.title}</span>
                      <span className="text-xs text-muted-foreground ml-1.5">{f.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>{/* end Row 2 */}

        {/* ══ Row 3: 组织最该抓哪几件事（全宽） ══ */}
        <div ref={ref3} className="scroll-reveal">
          <div className="bg-white rounded-xl border border-border overflow-hidden shadow-sm">
            <div className="h-1 bg-gradient-to-r from-orange-400 via-amber-400 to-yellow-400" />
            <div className="p-5 lg:p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-orange-400 to-amber-500 flex items-center justify-center shrink-0">
                  <Crosshair className="w-4.5 h-4.5 text-white" />
                </div>
                <div>
                  <div className="flex items-center gap-2.5 mb-0.5">
                    <h3 className="text-lg font-bold text-foreground">组织最该抓哪几件事</h3>
                    <span className="px-2 py-0.5 rounded text-[10px] font-semibold text-orange-600 bg-orange-50 border border-orange-100">行动优先级</span>
                  </div>
                  <p className="text-sm text-muted-foreground">如果一个企业现在要真正把组织抓起来，最先看这 <span className="text-orange-600 font-semibold">6 件事</span></p>
                </div>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
                {priorityItems.map((item) => {
                  const c = colorMap[item.color];
                  const Icon = item.icon;
                  return (
                    <div key={item.num} className={`rounded-lg border ${c.border} ${c.bg} p-3`}>
                      <div className="flex items-center gap-2 mb-2">
                        <div className={`w-7 h-7 rounded-md ${c.badge} flex items-center justify-center shrink-0`}>
                          <Icon className="w-3.5 h-3.5" />
                        </div>
                        <span className={`text-sm font-bold ${c.text}`}>{item.num} {item.title}</span>
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>{/* end Row 3 */}

      </div>
    </section>
  );
}
