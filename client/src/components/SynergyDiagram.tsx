/*
 * SynergyDiagram: 协同系统动态图
 * 展示"人、职责、权力、流程、资源、机制"六要素围绕"共同目标"联动形成协同系统
 * 设计：六个节点环绕中心，动态连线脉冲，hover 高亮关联，点击展示详情
 */
import { useState, useEffect, useRef } from "react";
import { User, Briefcase, Shield, ArrowRightLeft, Database, Settings, Target } from "lucide-react";

interface Element {
  id: string;
  label: string;
  icon: typeof User;
  color: string;       // node fill
  stroke: string;      // line color
  glow: string;        // glow effect color
  desc: string;        // short description
  detail: string;      // hover detail
}

const elements: Element[] = [
  {
    id: "people",
    label: "人",
    icon: User,
    color: "#3b82f6",
    stroke: "#60a5fa",
    glow: "rgba(59,130,246,0.3)",
    desc: "执行主体",
    detail: "组织中一切动作的发起者和执行者，是组织最核心的要素。",
  },
  {
    id: "duty",
    label: "职责",
    icon: Briefcase,
    color: "#0ea5e9",
    stroke: "#38bdf8",
    glow: "rgba(14,165,233,0.3)",
    desc: "责任边界",
    detail: "明确每个人、每个岗位该做什么、不该做什么，是分工的基础。",
  },
  {
    id: "power",
    label: "权力",
    icon: Shield,
    color: "#8b5cf6",
    stroke: "#a78bfa",
    glow: "rgba(139,92,246,0.3)",
    desc: "决策授权",
    detail: "谁有权决定什么、在什么层级决定，权力配置决定组织效率。",
  },
  {
    id: "process",
    label: "流程",
    icon: ArrowRightLeft,
    color: "#14b8a6",
    stroke: "#2dd4bf",
    glow: "rgba(20,184,166,0.3)",
    desc: "运转路径",
    detail: "事情沿什么路径流动、经过哪些节点、如何衔接，是组织运转的轨道。",
  },
  {
    id: "resource",
    label: "资源",
    icon: Database,
    color: "#f59e0b",
    stroke: "#fbbf24",
    glow: "rgba(245,158,11,0.3)",
    desc: "能量供给",
    detail: "人力、资金、技术、信息等资源的配置方式，决定组织的执行力。",
  },
  {
    id: "mechanism",
    label: "机制",
    icon: Settings,
    color: "#ef4444",
    stroke: "#f87171",
    glow: "rgba(239,68,68,0.3)",
    desc: "运行规则",
    detail: "目标、激励、考核、协同等规则系统，是组织持续运转的引擎。",
  },
];

export default function SynergyDiagram() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [animPhase, setAnimPhase] = useState(0);
  const svgRef = useRef<SVGSVGElement>(null);

  // Continuous animation phase for pulse effects
  useEffect(() => {
    const timer = setInterval(() => {
      setAnimPhase((p) => (p + 1) % 360);
    }, 50);
    return () => clearInterval(timer);
  }, []);

  // Layout: hexagonal positions around center
  const cx = 240;
  const cy = 210;
  const radius = 135;

  const positions = elements.map((_, i) => {
    const angle = (Math.PI * 2 * i) / 6 - Math.PI / 2;
    return {
      x: cx + radius * Math.cos(angle),
      y: cy + radius * Math.sin(angle),
    };
  });

  // Generate connections: each node connects to center + adjacent nodes
  const connections: { from: number; to: number; type: "center" | "adjacent" }[] = [];
  elements.forEach((_, i) => {
    connections.push({ from: i, to: -1, type: "center" }); // to center
    connections.push({ from: i, to: (i + 1) % 6, type: "adjacent" }); // to next
  });

  const pulseOffset = (index: number) => {
    return ((animPhase + index * 60) % 360) / 360;
  };

  return (
    <div className="relative w-full max-w-[520px] mx-auto">
      {/* Title */}
      <p
        className="text-center text-[10px] text-primary/50 font-semibold tracking-[0.12em] uppercase mb-3"
        style={{ fontFamily: '"JetBrains Mono", monospace' }}
      >
        SYNERGY SYSTEM
      </p>

      <div className="relative" style={{ paddingBottom: "95%" }}>
        <svg
          ref={svgRef}
          viewBox="0 0 480 455"
          className="absolute inset-0 w-full h-full"
          style={{ overflow: "visible" }}
        >
          <defs>
            {/* Glow filter */}
            <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            {/* Pulse gradient for each element */}
            {elements.map((el, i) => (
              <linearGradient key={el.id} id={`grad-${el.id}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor={el.stroke} stopOpacity={0.8} />
                <stop offset="100%" stopColor={el.color} stopOpacity={0.4} />
              </linearGradient>
            ))}
            {/* Animated dash pattern */}
            <pattern id="flowDots" width="12" height="4" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.2" fill="currentColor" opacity="0.6" />
            </pattern>
          </defs>

          {/* Background subtle grid */}
          <g opacity={0.04}>
            {[...Array(9)].map((_, i) => (
              <line key={`h${i}`} x1="0" y1={i * 50} x2="480" y2={i * 50} stroke="currentColor" strokeWidth="0.5" />
            ))}
            {[...Array(10)].map((_, i) => (
              <line key={`v${i}`} x1={i * 53} y1="0" x2={i * 53} y2="400" stroke="currentColor" strokeWidth="0.5" />
            ))}
          </g>

          {/* Connection lines: node to center */}
          {elements.map((el, i) => {
            const pos = positions[i];
            const isActive = activeId === el.id || activeId === null;
            const pulse = pulseOffset(i);
            // Animated dot position along line
            const dotX = pos.x + (cx - pos.x) * pulse;
            const dotY = pos.y + (cy - pos.y) * pulse;

            return (
              <g key={`line-center-${i}`} opacity={isActive ? 1 : 0.15} className="transition-opacity duration-300">
                {/* Base line */}
                <line
                  x1={pos.x}
                  y1={pos.y}
                  x2={cx}
                  y2={cy}
                  stroke={el.stroke}
                  strokeWidth={activeId === el.id ? 2 : 1}
                  strokeOpacity={0.25}
                  strokeDasharray="4 4"
                />
                {/* Animated pulse dot */}
                <circle
                  cx={dotX}
                  cy={dotY}
                  r={activeId === el.id ? 3.5 : 2.5}
                  fill={el.color}
                  opacity={0.8}
                >
                  <animate
                    attributeName="opacity"
                    values="0.3;0.9;0.3"
                    dur="2s"
                    begin={`${i * 0.33}s`}
                    repeatCount="indefinite"
                  />
                </circle>
              </g>
            );
          })}

          {/* Connection lines: adjacent nodes (outer ring) */}
          {elements.map((el, i) => {
            const from = positions[i];
            const to = positions[(i + 1) % 6];
            const isActive =
              activeId === null ||
              activeId === el.id ||
              activeId === elements[(i + 1) % 6].id;

            return (
              <g key={`line-adj-${i}`} opacity={isActive ? 1 : 0.1} className="transition-opacity duration-300">
                <line
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  stroke={el.stroke}
                  strokeWidth={1}
                  strokeOpacity={0.15}
                  strokeDasharray="3 6"
                />
              </g>
            );
          })}

          {/* Center node: 共同目标 */}
          <g
            className="cursor-pointer"
            onMouseEnter={() => setActiveId(null)}
            onClick={() => setActiveId(null)}
          >
            {/* Outer pulse ring */}
            <circle cx={cx} cy={cy} r="38" fill="none" stroke="url(#grad-people)" strokeWidth="1" opacity={0.3}>
              <animate attributeName="r" values="38;46;38" dur="3s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.3;0.05;0.3" dur="3s" repeatCount="indefinite" />
            </circle>
            {/* Main circle */}
            <circle
              cx={cx}
              cy={cy}
              r="36"
              fill="oklch(0.42 0.12 255)"
              stroke="oklch(0.50 0.14 255)"
              strokeWidth="2"
              filter="url(#glow)"
            />
            {/* Icon */}
            <g transform={`translate(${cx - 10}, ${cy - 16})`}>
              <Target x="0" y="0" width="20" height="20" stroke="white" strokeWidth="1.8" fill="none" />
            </g>
            {/* Text */}
            <text
              x={cx}
              y={cy + 12}
              textAnchor="middle"
              fill="white"
              fontSize="10"
              fontWeight="600"
              fontFamily="'Noto Sans SC', sans-serif"
            >
              共同目标
            </text>
          </g>

          {/* Element nodes */}
          {elements.map((el, i) => {
            const pos = positions[i];
            const Icon = el.icon;
            const isActive = activeId === el.id;
            const isAnyActive = activeId !== null;
            const nodeOpacity = !isAnyActive ? 1 : isActive ? 1 : 0.35;

            return (
              <g
                key={el.id}
                className="cursor-pointer transition-all duration-300"
                opacity={nodeOpacity}
                onMouseEnter={() => setActiveId(el.id)}
                onMouseLeave={() => setActiveId(null)}
                onClick={() => setActiveId(isActive ? null : el.id)}
              >
                {/* Active glow */}
                {isActive && (
                  <circle cx={pos.x} cy={pos.y} r="34" fill={el.glow} opacity={0.5}>
                    <animate attributeName="r" values="34;40;34" dur="2s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.5;0.15;0.5" dur="2s" repeatCount="indefinite" />
                  </circle>
                )}
                {/* Node background */}
                <circle
                  cx={pos.x}
                  cy={pos.y}
                  r={isActive ? 30 : 28}
                  fill="white"
                  stroke={el.color}
                  strokeWidth={isActive ? 2.5 : 1.5}
                  className="transition-all duration-300"
                  style={{
                    filter: isActive ? `drop-shadow(0 0 8px ${el.glow})` : "none",
                  }}
                />
                {/* Icon placeholder - using text as SVG foreignObject for lucide icons */}
                <circle
                  cx={pos.x}
                  cy={pos.y - 4}
                  r="10"
                  fill={el.color}
                  opacity={0.12}
                />
                <text
                  x={pos.x}
                  y={pos.y - 1}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill={el.color}
                  fontSize="14"
                  fontWeight="700"
                >
                  {el.label.charAt(0)}
                </text>
                {/* Label */}
                <text
                  x={pos.x}
                  y={pos.y + 14}
                  textAnchor="middle"
                  fill={el.color}
                  fontSize="9"
                  fontWeight="600"
                  fontFamily="'Noto Sans SC', sans-serif"
                >
                  {el.label}
                </text>
                {/* Subtitle below node */}
                <text
                  x={pos.x}
                  y={pos.y + 46}
                  textAnchor="middle"
                  fill="oklch(0.55 0.02 255)"
                  fontSize="8"
                  fontFamily="'Noto Sans SC', sans-serif"
                >
                  {el.desc}
                </text>
              </g>
            );
          })}

          {/* "协同系统" label at bottom */}
          <text
            x={cx}
            y="430"
            textAnchor="middle"
            fill="oklch(0.55 0.02 255)"
            fontSize="9"
            fontFamily="'JetBrains Mono', monospace"
            letterSpacing="0.15em"
            opacity={0.5}
          >
            SYNERGY SYSTEM
          </text>
        </svg>
      </div>

      {/* Detail tooltip below diagram */}
      <div
        className={`mt-2 text-center transition-all duration-300 min-h-[48px] ${
          activeId ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
        }`}
      >
        {activeId && (() => {
          const el = elements.find((e) => e.id === activeId);
          if (!el) return null;
          return (
            <div className="inline-flex items-center gap-3 bg-white border border-border rounded-lg px-4 py-2.5 shadow-sm">
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: el.color }}
              />
              <div className="text-left">
                <span className="text-sm font-semibold text-foreground">{el.label}</span>
                <span className="text-xs text-muted-foreground/60 mx-1.5">·</span>
                <span className="text-xs text-muted-foreground">{el.desc}</span>
                <p className="text-xs text-muted-foreground/70 mt-0.5 leading-relaxed">{el.detail}</p>
              </div>
            </div>
          );
        })()}
      </div>
    </div>
  );
}
