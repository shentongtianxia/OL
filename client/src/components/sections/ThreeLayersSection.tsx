/*
 * Design: Three-layer model section with visual depth representation
 * Style: SSEP-inspired cards with color-coded layers and iceberg metaphor
 */
import { useState } from "react";
import { Layers, Eye, Settings, Heart, ChevronDown, ChevronUp } from "lucide-react";
import SectionHeader from "../SectionHeader";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const layers = [
  {
    icon: Eye,
    title: "表层",
    subtitle: "看得见的组织形态层",
    color: "bg-sky-50 border-sky-200 text-sky-900",
    iconBg: "bg-sky-100",
    iconColor: "text-sky-600",
    barColor: "bg-sky-400",
    accentColor: "#0ea5e9",
    items: ["部门设置", "岗位编制", "汇报关系", "层级边界", "组织架构图"],
    detail: "表层是组织中最容易被看到的部分，也是大多数人对组织的第一印象。它回答的是：谁在哪里、向谁汇报、部门怎么划分。但表层只是冰山一角，如果只关注表层，就会误以为画一张架构图就是做组织建设。",
    analogy: "如同建筑的外立面，人人可见，但不是建筑的全部。",
    depth: "20%",
  },
  {
    icon: Settings,
    title: "中层",
    subtitle: "驱动组织运转的规则层",
    color: "bg-blue-50 border-blue-200 text-blue-900",
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
    barColor: "bg-blue-500",
    accentColor: "#3b82f6",
    items: ["目标管理机制", "决策机制", "协同机制", "激励约束机制", "业务流程", "复盘机制"],
    detail: "中层是组织真正运转的引擎。它回答的是：目标怎么定、事情怎么推、资源怎么配、绩效怎么评。中层决定了组织的效率和执行力。很多企业架构画得很好，但运转不起来，问题往往出在中层。",
    analogy: "如同建筑的管线系统和结构框架，看不见但决定了建筑能否正常运转。",
    depth: "50%",
  },
  {
    icon: Heart,
    title: "深层",
    subtitle: "决定行为方式的底层操作系统",
    color: "bg-indigo-50 border-indigo-200 text-indigo-900",
    iconBg: "bg-indigo-100",
    iconColor: "text-indigo-600",
    barColor: "bg-indigo-600",
    accentColor: "#4f46e5",
    items: ["价值取向", "行为习惯", "思维模式", "干部风格", "文化氛围", "信任基础"],
    detail: "深层是组织的底层操作系统，决定了同样的规则下，大家怎么理解、怎么执行。两家公司可以有一模一样的制度，但文化不同，执行结果可能天差地别。深层最难改变，但影响最深远。",
    analogy: "如同建筑的地基，决定了整栋建筑的承载力和寿命。",
    depth: "80%",
  },
];

export default function ThreeLayersSection() {
  const [expandedLayer, setExpandedLayer] = useState<number | null>(null);
  const ref1 = useScrollReveal();
  const ref2 = useScrollReveal();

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

        {/* Iceberg visual metaphor */}
        <div ref={ref2} className="scroll-reveal mb-10">
          <div className="bg-white rounded-xl border border-border p-6 lg:p-8">
            <div className="flex flex-col lg:flex-row gap-8 items-center">
              {/* Iceberg SVG */}
              <div className="w-full lg:w-64 shrink-0">
                <svg viewBox="0 0 240 320" className="w-full max-w-[240px] mx-auto" fill="none">
                  {/* Water line */}
                  <line x1="0" y1="100" x2="240" y2="100" stroke="#93c5fd" strokeWidth="1.5" strokeDasharray="6 4" />
                  <text x="220" y="95" fontSize="9" fill="#93c5fd" textAnchor="end" fontFamily="JetBrains Mono, monospace">水面</text>

                  {/* Surface layer - above water */}
                  <polygon points="90,20 150,20 170,100 70,100" fill="#e0f2fe" stroke="#0ea5e9" strokeWidth="1.5" />
                  <text x="120" y="65" fontSize="13" fill="#0369a1" textAnchor="middle" fontWeight="bold" fontFamily="Noto Sans SC, sans-serif">表层</text>

                  {/* Middle layer - below water */}
                  <polygon points="70,100 170,100 200,210 40,210" fill="#dbeafe" stroke="#3b82f6" strokeWidth="1.5" />
                  <text x="120" y="160" fontSize="13" fill="#1d4ed8" textAnchor="middle" fontWeight="bold" fontFamily="Noto Sans SC, sans-serif">中层</text>

                  {/* Deep layer - deep below */}
                  <polygon points="40,210 200,210 220,300 20,300" fill="#e0e7ff" stroke="#4f46e5" strokeWidth="1.5" />
                  <text x="120" y="260" fontSize="13" fill="#3730a3" textAnchor="middle" fontWeight="bold" fontFamily="Noto Sans SC, sans-serif">深层</text>

                  {/* Depth labels */}
                  <text x="12" y="65" fontSize="8" fill="#64748b" fontFamily="JetBrains Mono, monospace">20%</text>
                  <text x="12" y="160" fontSize="8" fill="#64748b" fontFamily="JetBrains Mono, monospace">50%</text>
                  <text x="12" y="260" fontSize="8" fill="#64748b" fontFamily="JetBrains Mono, monospace">80%</text>
                </svg>
              </div>

              {/* Description */}
              <div className="flex-1 space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    组织如同冰山，大多数人只看到水面以上的<strong className="text-sky-600">表层</strong>（架构图、部门设置），
                    却忽略了水面以下更重要的<strong className="text-blue-600">中层</strong>（机制、流程）和<strong className="text-indigo-600">深层</strong>（文化、价值观）。
                  </p>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {layers.map((l, i) => (
                    <div key={i} className="text-center">
                      <div className="text-2xl font-bold" style={{ color: l.accentColor }}>{l.depth}</div>
                      <div className="text-xs text-muted-foreground mt-1">
                        {i === 0 ? "可见度高" : i === 1 ? "需要深入了解" : "最难触及"}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Three layer cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {layers.map((layer, i) => {
            const Icon = layer.icon;
            const isExpanded = expandedLayer === i;
            return (
              <div
                key={i}
                className={`scroll-reveal rounded-xl border ${layer.color} p-6 transition-all duration-300 cursor-pointer hover:shadow-lg ${
                  isExpanded ? "shadow-lg ring-1 ring-current/5" : ""
                }`}
                style={{ transitionDelay: `${i * 100}ms` }}
                onClick={() => setExpandedLayer(isExpanded ? null : i)}
              >
                {/* Depth bar */}
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-1 rounded-full ${layer.barColor}`} style={{ height: `${(i + 1) * 16 + 16}px` }} />
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <div className={`w-8 h-8 rounded-lg ${layer.iconBg} flex items-center justify-center`}>
                        <Icon className={`w-4 h-4 ${layer.iconColor}`} />
                      </div>
                      <h3 className="text-xl font-bold">{layer.title}</h3>
                    </div>
                    <p className="text-sm opacity-70">{layer.subtitle}</p>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {layer.items.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 rounded-md bg-white/60 text-xs font-medium border border-current/5"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                {/* Expand toggle */}
                <div className="flex items-center gap-1 text-xs opacity-50">
                  {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  <span>{isExpanded ? "收起" : "点击展开详解"}</span>
                </div>

                {/* Expanded content */}
                {isExpanded && (
                  <div className="mt-4 pt-4 border-t border-current/10 space-y-3">
                    <p className="text-sm leading-relaxed opacity-80">{layer.detail}</p>
                    <div className="bg-white/50 rounded-lg px-4 py-3 border border-current/5">
                      <p className="text-xs font-medium opacity-50 mb-1">类比</p>
                      <p className="text-sm italic opacity-70">{layer.analogy}</p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Key insight */}
        <div className="scroll-reveal mt-8 bg-white rounded-xl border border-border p-5 flex items-start gap-4">
          <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center shrink-0 mt-0.5">
            <span className="text-amber-600 text-sm font-bold">!</span>
          </div>
          <div>
            <p className="text-sm font-semibold text-foreground mb-1">关键认知</p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              大多数企业只关注表层（画架构图），忽略中层（建机制）和深层（塑文化）。真正的组织建设，必须三层一起抓。表层决定形态，中层决定效率，深层决定持久力。
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
