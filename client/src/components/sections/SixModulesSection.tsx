/*
 * Design: Six core modules section with SSEP-style interactive cards
 * 2x3 grid layout for first 5, full-width for capability module
 */
import { useState } from "react";
import { LayoutGrid, Building2, Cog, Route, Heart, Users, Zap, ChevronDown, ChevronUp } from "lucide-react";
import SectionHeader from "../SectionHeader";
import { useScrollReveal } from "@/hooks/useScrollReveal";

interface ModuleData {
  icon: typeof Building2;
  title: string;
  question: string;
  subtitle: string;
  layer: string;
  layerColor: string;
  borderColor: string;
  iconBg: string;
  iconColor: string;
  tags: string[];
  detail: string;
  boundary: string;
  isCapability?: boolean;
}

const modules: ModuleData[] = [
  {
    icon: Building2,
    title: "组织结构",
    question: "人和职责怎么摆",
    subtitle: "看得见的分工与层级",
    layer: "表层",
    layerColor: "text-sky-600 bg-sky-50",
    borderColor: "border-sky-200/60 hover:border-sky-300",
    iconBg: "bg-sky-100",
    iconColor: "text-sky-600",
    tags: ["部门设置", "职能分工", "汇报关系", "管理层级", "事业部/矩阵"],
    detail: "组织结构是组织的骨架，决定了人和职责的基本排列方式。它回答的核心问题是：谁负责什么、谁向谁汇报、权力如何分配。常见形态包括职能制、事业部制、矩阵制等。",
    boundary: "结构只解决'摆放'问题，不解决'运转'问题。有结构但没有机制，组织只是一张静态的图。",
  },
  {
    icon: Cog,
    title: "组织机制",
    question: "组织怎么转",
    subtitle: "组织如何运转的规则系统",
    layer: "中层",
    layerColor: "text-blue-600 bg-blue-50",
    borderColor: "border-blue-200/60 hover:border-blue-300",
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
    tags: ["目标机制", "责任机制", "决策机制", "协同机制", "资源配置", "激励约束", "监督复盘"],
    detail: "组织机制是让组织真正运转起来的规则系统。它回答的核心问题是：目标怎么定、责任怎么分、决策怎么做、绩效怎么评、资源怎么配。机制是组织的发动机。",
    boundary: "机制和流程的区别：机制是规则（决定'该不该做、谁来做'），流程是路径（决定'怎么做、按什么顺序做'）。",
  },
  {
    icon: Route,
    title: "组织流程",
    question: "事情怎么流",
    subtitle: "事情如何沿路径流动",
    layer: "中层",
    layerColor: "text-blue-600 bg-blue-50",
    borderColor: "border-blue-200/60 hover:border-blue-300",
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
    tags: ["客户导入", "产品开发", "订单交付", "客诉闭环", "阶段门", "输入输出", "升级回退"],
    detail: "组织流程把复杂工作变成可执行、可衔接的步骤系统。它回答的核心问题是：一件事从哪里开始、经过哪些环节、到哪里结束、每个环节的输入输出是什么。",
    boundary: "流程本质上是机制的一种具体表现形式。机制定规则，流程定路径。流程属于中层，是机制落地的载体。",
  },
  {
    icon: Heart,
    title: "组织文化",
    question: "大家默认怎么做事",
    subtitle: "决定行为方式的底层操作系统",
    layer: "深层",
    layerColor: "text-indigo-600 bg-indigo-50",
    borderColor: "border-indigo-200/60 hover:border-indigo-300",
    iconBg: "bg-indigo-100",
    iconColor: "text-indigo-600",
    tags: ["价值观", "行为准则", "责任意识", "协同意识", "结果导向", "学习复盘", "真话机制"],
    detail: "组织文化决定了同样规则下，大家怎么理解、怎么执行。两家公司可以有一模一样的制度，但文化不同，执行结果天差地别。文化是组织最深层的操作系统。",
    boundary: "文化不是口号，不是贴在墙上的标语。文化是'老板不在的时候，大家默认怎么做事'。",
  },
  {
    icon: Users,
    title: "人才与干部",
    question: "谁来承接组织",
    subtitle: "让组织设计落到现实动作中",
    layer: "贯穿层",
    layerColor: "text-violet-600 bg-violet-50",
    borderColor: "border-violet-200/60 hover:border-violet-300",
    iconBg: "bg-violet-100",
    iconColor: "text-violet-600",
    tags: ["人岗匹配", "干部责任", "人才梯队", "成长路径", "用人标准", "提拔淘汰"],
    detail: "再好的结构、机制、流程、文化，最终都要靠人来承接和执行。人才与干部是组织的执行主体。干部的能力、意愿和风格，直接决定了组织设计能否落地。",
    boundary: "人才不是独立于组织之外的变量，而是组织系统的一部分。组织建设必须同步考虑人的问题。",
  },
  {
    icon: Zap,
    title: "组织能力",
    question: "组织最终能稳定做成什么",
    subtitle: "系统最终沉淀出的稳定战斗力",
    layer: "沉淀层",
    layerColor: "text-teal-600 bg-teal-50",
    borderColor: "border-teal-300/70 hover:border-teal-400",
    iconBg: "bg-teal-100",
    iconColor: "text-teal-600",
    tags: ["客户导入能力", "项目推进能力", "研发转量产", "质量闭环", "供应链协同", "复制能力"],
    detail: "组织能力不是单一模块，而是结构、机制、流程、文化和人才长期联动的结果。它回答的核心问题是：这个组织能稳定地、可重复地做成什么事情。",
    boundary: "组织能力不是某个人的能力，也不是某个部门的能力。它是整个组织系统运转后沉淀出来的稳定输出能力。",
    isCapability: true,
  },
];

export default function SixModulesSection() {
  const [expandedModule, setExpandedModule] = useState<number | null>(null);
  const ref1 = useScrollReveal();
  const ref2 = useScrollReveal();

  const regularModules = modules.filter((m) => !m.isCapability);
  const capabilityModule = modules.find((m) => m.isCapability)!;

  return (
    <section id="six-modules" className="py-20 bg-background">
      <div className="container mx-auto">
        <div ref={ref1} className="scroll-reveal">
          <SectionHeader
            number="03"
            icon={<LayoutGrid className="w-5 h-5 text-white" />}
            iconBg="bg-indigo-600"
            title="六大核心模块"
            subtitle="组织的六个核心组成部分，从结构到能力，层层递进"
          />
        </div>

        {/* Regular modules - 2x3 grid on desktop, becomes 2 cols on tablet */}
        <div ref={ref2} className="scroll-reveal stagger-children">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-5">
            {regularModules.map((mod, i) => {
              const Icon = mod.icon;
              const isExpanded = expandedModule === i;
              return (
                <div
                  key={i}
                  onClick={() => setExpandedModule(isExpanded ? null : i)}
                  className={`bg-white rounded-xl border ${mod.borderColor} p-5 transition-all duration-300 cursor-pointer hover:shadow-lg ${
                    isExpanded ? "shadow-lg" : ""
                  }`}
                >
                  {/* Header */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2.5">
                      <div className={`w-8 h-8 rounded-lg ${mod.iconBg} flex items-center justify-center`}>
                        <Icon className={`w-4 h-4 ${mod.iconColor}`} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-sm font-bold text-foreground">{mod.title}</h3>
                          <span className={`px-1.5 py-0.5 rounded text-[10px] font-semibold ${mod.layerColor}`}>
                            {mod.layer}
                          </span>
                        </div>
                      </div>
                    </div>
                    {isExpanded ? (
                      <ChevronUp className="w-3.5 h-3.5 text-muted-foreground/30 shrink-0" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5 text-muted-foreground/30 shrink-0" />
                    )}
                  </div>

                  {/* Question */}
                  <p className="text-xs text-muted-foreground mb-2.5">
                    回答：<strong className="text-foreground/70">{mod.question}</strong>
                  </p>

                  {/* Subtitle */}
                  <p className="text-xs text-muted-foreground/70 mb-3">{mod.subtitle}</p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {mod.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded bg-muted text-[11px] font-medium text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Expanded content */}
                  {isExpanded && (
                    <div className="mt-4 pt-3 border-t border-border space-y-2.5">
                      <p className="text-sm text-foreground/75 leading-relaxed">{mod.detail}</p>
                      <div className="bg-muted/40 rounded-lg px-3.5 py-2.5">
                        <p className="text-[11px] font-semibold text-muted-foreground/60 mb-0.5">边界说明</p>
                        <p className="text-xs text-muted-foreground leading-relaxed">{mod.boundary}</p>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Capability module - full width special card */}
          {(() => {
            const Icon = capabilityModule.icon;
            const isExpanded = expandedModule === 5;
            return (
              <div
                onClick={() => setExpandedModule(isExpanded ? null : 5)}
                className={`bg-teal-50/30 rounded-xl border border-teal-300/50 hover:border-teal-400/70 p-6 transition-all duration-300 cursor-pointer hover:shadow-lg ${
                  isExpanded ? "shadow-lg" : ""
                }`}
              >
                <div className="flex flex-col lg:flex-row lg:items-start gap-5">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-teal-100 flex items-center justify-center">
                          <Icon className="w-5 h-5 text-teal-600" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="text-base font-bold text-foreground">{capabilityModule.title}</h3>
                            <span className="px-2 py-0.5 rounded text-[10px] font-semibold text-teal-600 bg-teal-50">
                              {capabilityModule.layer}
                            </span>
                          </div>
                          <p className="text-xs text-muted-foreground mt-0.5">
                            回答：<strong className="text-foreground/70">{capabilityModule.question}</strong>
                          </p>
                        </div>
                      </div>
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4 text-muted-foreground/30 shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-muted-foreground/30 shrink-0" />
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">{capabilityModule.subtitle}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {capabilityModule.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded bg-teal-100/50 text-[11px] font-medium text-teal-700"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Highlight box */}
                  <div className="lg:w-72 bg-teal-50 border border-teal-200 rounded-lg p-4 shrink-0">
                    <p className="text-sm font-semibold text-teal-800 mb-2">核心观点</p>
                    <p className="text-sm text-teal-700 leading-relaxed">
                      组织能力不是单一模块，而是结构、机制、流程、文化和人才<strong>长期联动</strong>的结果。
                    </p>
                  </div>
                </div>

                {isExpanded && (
                  <div className="mt-5 pt-4 border-t border-teal-200/50 space-y-2.5">
                    <p className="text-sm text-foreground/75 leading-relaxed">{capabilityModule.detail}</p>
                    <div className="bg-teal-50/50 rounded-lg px-4 py-3">
                      <p className="text-[11px] font-semibold text-teal-600/60 mb-0.5">边界说明</p>
                      <p className="text-xs text-teal-700/70 leading-relaxed">{capabilityModule.boundary}</p>
                    </div>
                  </div>
                )}
              </div>
            );
          })()}
        </div>
      </div>
    </section>
  );
}
