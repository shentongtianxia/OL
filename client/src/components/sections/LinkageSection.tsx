/*
 * Design: Linkage relationship section showing how modules interact
 * Features: Custom SVG diagram with animated connections, relationship flow
 */
import { GitBranch, ArrowRight, ArrowDown } from "lucide-react";
import SectionHeader from "../SectionHeader";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const relationships = [
  { from: "结构", action: "提供载体", color: "bg-sky-100 text-sky-700 border-sky-200", arrowColor: "text-sky-400" },
  { from: "机制", action: "驱动运行", color: "bg-blue-100 text-blue-700 border-blue-200", arrowColor: "text-blue-400" },
  { from: "流程", action: "固化路径", color: "bg-blue-100 text-blue-700 border-blue-200", arrowColor: "text-blue-400" },
  { from: "文化", action: "塑造行为", color: "bg-indigo-100 text-indigo-700 border-indigo-200", arrowColor: "text-indigo-400" },
  { from: "人才", action: "承接系统", color: "bg-violet-100 text-violet-700 border-violet-200", arrowColor: "text-violet-400" },
];

const moduleNodes = [
  { label: "结构", x: 60, y: 40, fill: "#e0f2fe", stroke: "#0ea5e9", textFill: "#0369a1" },
  { label: "机制", x: 180, y: 40, fill: "#dbeafe", stroke: "#3b82f6", textFill: "#1d4ed8" },
  { label: "流程", x: 300, y: 40, fill: "#dbeafe", stroke: "#3b82f6", textFill: "#1d4ed8" },
  { label: "文化", x: 60, y: 120, fill: "#e0e7ff", stroke: "#4f46e5", textFill: "#3730a3" },
  { label: "人才", x: 300, y: 120, fill: "#ede9fe", stroke: "#7c3aed", textFill: "#5b21b6" },
];

export default function LinkageSection() {
  const ref1 = useScrollReveal();
  const ref2 = useScrollReveal();
  const ref3 = useScrollReveal();

  return (
    <section id="linkage" className="py-20 bg-muted/30">
      <div className="container mx-auto">
        <div ref={ref1} className="scroll-reveal">
          <SectionHeader
            number="04"
            icon={<GitBranch className="w-5 h-5 text-white" />}
            iconBg="bg-teal-600"
            title="联动关系"
            subtitle="理解升维：这些模块不是孤立存在的，而是相互联动、共同沉淀为组织能力"
          />
        </div>

        {/* Custom SVG Diagram */}
        <div ref={ref2} className="scroll-reveal mb-10 flex justify-center">
          <div className="bg-white rounded-xl border border-border p-6 lg:p-8 w-full max-w-2xl">
            <svg viewBox="0 0 360 240" className="w-full" fill="none">
              {/* Connection lines from modules to center */}
              {moduleNodes.map((node, i) => (
                <line
                  key={`line-${i}`}
                  x1={node.x}
                  y1={node.y + 16}
                  x2={180}
                  y2={180}
                  stroke={node.stroke}
                  strokeWidth="1.5"
                  strokeDasharray="4 3"
                  opacity="0.4"
                >
                  <animate
                    attributeName="stroke-dashoffset"
                    from="0"
                    to="-14"
                    dur={`${2 + i * 0.3}s`}
                    repeatCount="indefinite"
                  />
                </line>
              ))}

              {/* Module nodes */}
              {moduleNodes.map((node, i) => (
                <g key={`node-${i}`}>
                  <rect
                    x={node.x - 30}
                    y={node.y - 14}
                    width="60"
                    height="28"
                    rx="6"
                    fill={node.fill}
                    stroke={node.stroke}
                    strokeWidth="1.5"
                  />
                  <text
                    x={node.x}
                    y={node.y + 4}
                    fontSize="12"
                    fill={node.textFill}
                    textAnchor="middle"
                    fontWeight="bold"
                    fontFamily="Noto Sans SC, sans-serif"
                  >
                    {node.label}
                  </text>
                </g>
              ))}

              {/* Center capability node */}
              <circle cx="180" cy="185" r="32" fill="#f0fdfa" stroke="#14b8a6" strokeWidth="2" />
              <text x="180" y="181" fontSize="11" fill="#0d9488" textAnchor="middle" fontWeight="bold" fontFamily="Noto Sans SC, sans-serif">组织</text>
              <text x="180" y="196" fontSize="11" fill="#0d9488" textAnchor="middle" fontWeight="bold" fontFamily="Noto Sans SC, sans-serif">能力</text>

              {/* Animated pulse on center */}
              <circle cx="180" cy="185" r="32" fill="none" stroke="#14b8a6" strokeWidth="1" opacity="0.3">
                <animate attributeName="r" from="32" to="48" dur="2s" repeatCount="indefinite" />
                <animate attributeName="opacity" from="0.3" to="0" dur="2s" repeatCount="indefinite" />
              </circle>

              {/* Labels */}
              <text x="180" y="15" fontSize="9" fill="#94a3b8" textAnchor="middle" fontFamily="JetBrains Mono, monospace" letterSpacing="0.1em">MODULE LINKAGE</text>
            </svg>
          </div>
        </div>

        {/* Relationship flow */}
        <div ref={ref3} className="scroll-reveal">
          <div className="bg-white rounded-xl border border-border p-6 mb-6">
            <h3 className="text-base font-bold text-foreground mb-5">模块联动关系链</h3>
            <div className="space-y-3">
              {relationships.map((rel, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 group"
                >
                  <span className="section-number text-muted-foreground/40 w-6">{String(i + 1).padStart(2, "0")}</span>
                  <div className={`px-3 py-1.5 rounded-lg border text-sm font-semibold ${rel.color} min-w-[4rem] text-center`}>
                    {rel.from}
                  </div>
                  <ArrowRight className={`w-4 h-4 ${rel.arrowColor} shrink-0 group-hover:translate-x-1 transition-transform`} />
                  <span className="text-sm text-foreground/70 font-medium">{rel.action}</span>
                </div>
              ))}
              {/* Convergence arrow */}
              <div className="flex justify-center py-2">
                <ArrowDown className="w-5 h-5 text-teal-400" />
              </div>
              {/* Final convergence */}
              <div className="flex items-center gap-3 pt-2 border-t border-border">
                <span className="section-number text-muted-foreground/40 w-6">06</span>
                <div className="px-3 py-1.5 rounded-lg border bg-teal-100 text-teal-700 border-teal-200 text-sm font-semibold">
                  多要素联动
                </div>
                <ArrowRight className="w-4 h-4 text-teal-400 shrink-0" />
                <span className="text-sm font-bold text-teal-700">沉淀为组织能力</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="section-number text-muted-foreground/40 w-6">07</span>
                <div className="px-3 py-1.5 rounded-lg border bg-amber-100 text-amber-700 border-amber-200 text-sm font-semibold">
                  组织能力
                </div>
                <ArrowRight className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="text-sm font-bold text-amber-700">支撑经营结果与组织结果</span>
              </div>
            </div>
          </div>
        </div>

        {/* Key statement */}
        <div className="scroll-reveal bg-gradient-to-r from-teal-600 to-teal-700 rounded-xl p-6 text-white shadow-lg">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
              <span className="text-lg font-bold">!</span>
            </div>
            <div>
              <p className="text-sm font-medium text-white/70 mb-2">核心结论</p>
              <p className="text-lg font-bold leading-relaxed">
                组织能力不是单一模块，而是结构、机制、流程、文化和人才长期联动的结果。
              </p>
              <p className="text-sm text-white/60 mt-2 leading-relaxed">
                这意味着，提升组织能力不能只抓某一个点，必须系统性地建设所有模块，并让它们协同运转。
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
