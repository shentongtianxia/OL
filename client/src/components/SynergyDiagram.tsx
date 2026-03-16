/*
 * SynergyDiagram: 协同系统动态图
 * 展示"人、职责、权力、流程、资源、机制"六要素围绕"共同目标"联动形成协同系统
 * 齿轮咬合效果：中心大齿轮 + 节点hover时显示小齿轮与中心齿轮啮合
 * tooltip 使用绝对定位，不影响布局高度，避免跳动
 * 所有动画使用纯 SVG 原生动画，不触发 React 重渲染
 */
import { useState, useRef, useCallback, useEffect } from "react";
import { createPortal } from "react-dom";

interface Element {
  id: string;
  label: string;
  color: string;
  stroke: string;
  glow: string;
  desc: string;
  detail: string;
  role: string;       // 核心作用一句话
  ifNot: string[];    // 如果没有
  conclusion: string; // 核心结论
  tip: string;        // ✓ 提示语
  icon: string;       // emoji 图标
  index: string;      // 编号
}

const elements: Element[] = [
  {
    id: "people", label: "人", color: "#3b82f6", stroke: "#60a5fa", glow: "rgba(59,130,246,0.3)",
    desc: "执行主体", index: "01", icon: "👤",
    detail: "组织的第一要素是人。没有人，所有结构、流程、制度都没有意义。但仅仅有人，还不是组织。",
    role: "人是组织的主体，是所有系统运转的承载者。",
    ifNot: ["职责模糊", "工作重叠", "推诿责任"],
    conclusion: "人是组织的第一要素",
    tip: "人如果没有角色与职责，再多的人也只是一盘散沙，无法形成组织合力。",
  },
  {
    id: "duty", label: "职责", color: "#0ea5e9", stroke: "#38bdf8", glow: "rgba(14,165,233,0.3)",
    desc: "分工基础", index: "02", icon: "📋",
    detail: "职责解决的是「谁负责什么」的问题。销售负责客户，研发负责产品，生产负责制造，供应链负责采购与交付。",
    role: "职责是组织分工的核心，让每个人知道自己该做什么。",
    ifNot: ["重复劳动", "责任真空", "专业效率低"],
    conclusion: "责权必须对等",
    tip: "职责只有任务，还没有权力。明确职责之后，必须匹配相应的权力。",
  },
  {
    id: "power", label: "权力", color: "#8b5cf6", stroke: "#a78bfa", glow: "rgba(139,92,246,0.3)",
    desc: "执行保障", index: "03", icon: "⚡",
    detail: "权力解决的是「谁有权做决定」的问题。如果只有职责没有权力，负责人必须事事请示，有责任却没有能力完成责任。",
    role: "权力是职责得以执行的保障，没有权力的职责是空壳。",
    ifNot: ["事事请示", "有责无权", "组织低效"],
    conclusion: "职责越大，权力越匹配",
    tip: "组织设计经典原则：责权必须对等。职责越大，权力必须越匹配，否则组织一定低效。",
  },
  {
    id: "process", label: "流程", color: "#14b8a6", stroke: "#2dd4bf", glow: "rgba(20,184,166,0.3)",
    desc: "协作路径", index: "04", icon: "🔄",
    detail: "流程解决的是「事情怎么流动」的问题。组织里很多事情是多人接力完成的：客户订单→销售→研发→生产→物流→客户。",
    role: "流程把复杂协作变成清晰路径，让多人协作有章可循。",
    ifNot: ["信息断点", "工作遗漏", "推诿责任"],
    conclusion: "把复杂协作变成清晰路径",
    tip: "常见流程：客户导入流程、产品开发流程、订单交付流程、客诉闭环流程。",
  },
  {
    id: "resource", label: "资源", color: "#f59e0b", stroke: "#fbbf24", glow: "rgba(245,158,11,0.3)",
    desc: "物质基础", index: "05", icon: "💎",
    detail: "资源解决的是「事情用什么来完成」的问题。包括资金、设备、技术、数据、时间、人力。",
    role: "资源是组织运转的物质基础，没有资源再好的设计也无法执行。",
    ifNot: ["无法执行", "效率低下", "目标落空"],
    conclusion: "资源分配决定组织效率",
    tip: "研发需要实验设备，生产需要工厂，销售需要市场预算。资源分配是否合理，直接决定组织效率。",
  },
  {
    id: "mechanism", label: "机制", color: "#ef4444", stroke: "#f87171", glow: "rgba(239,68,68,0.3)",
    desc: "运行规则", index: "06", icon: "⚙️",
    detail: "机制解决的是「组织如何运转」的问题。包括目标机制、决策机制、协同机制、激励机制、监督机制。",
    role: "机制让组织长期稳定运转，而不是靠个人推动。",
    ifNot: ["靠个人推动", "无绩效差别", "所有事找老板"],
    conclusion: "让组织长期稳定运转",
    tip: "没有绩效机制，努力与否没有差别；没有决策机制，所有事情都找老板；没有协同机制，部门互相推诿。",
  },
];

interface ExtraTooltip {
  title: string;
  desc: string;
  detail: string;
  color: string;
  role?: string;
  ifNot?: string[];
  conclusion?: string;
  tip?: string;
  icon?: string;
  index?: string;
}

const extraTooltips: Record<string, ExtraTooltip> = {
  center: {
    title: "共同目标", desc: "组织存在的前提", color: "#3b82f6", icon: "🎯", index: "00",
    detail: "组织存在的起点与前提。先有目标才需要组织。「共同」意味着统一不同角色的行动方向，避免内耗、推诿和方向分裂。",
    role: "共同目标是整个协同系统的核心驱动力。",
    ifNot: ["内耗严重", "方向分裂", "行动不一致"],
    conclusion: "先有目标，才需要组织",
    tip: "目标必须明确、可衡量、可分解，才能让六大要素围绕它有效联动。",
  },
  connection: {
    title: "连接", desc: "系统设计", color: "#6366f1", icon: "🔗", index: "07",
    detail: "不是「拥有这些元素」，而是把这些元素连接起来。很多公司什么都有，但仍然低效，原因就是这些元素碎片化存在。",
    role: "连接是组织从要素集合升级为系统的关键一步。",
    ifNot: ["岗位与绩效不一致", "流程与结构不匹配", "目标与资源脱节"],
    conclusion: "真正的组织设计，是系统设计",
    tip: "系统设计意味着：每一个要素的设计，都要考虑与其他要素的接口和联动关系。",
  },
  synergy: {
    title: "协同系统", desc: "组织的本质", color: "#0ea5e9", icon: "🌐", index: "08",
    detail: "组织本质上是一个协同系统。协同不是简单合作，而是不同角色围绕同一目标，形成相互配合的系统。",
    role: "协同系统让复杂目标得以被一群人高效完成。",
    ifNot: ["各自为战", "目标不一致", "接口不清晰"],
    conclusion: "协同系统三大特征：分工清晰、接口明确、目标一致",
    tip: "现代企业的问题不是一个人不够强，而是事情太复杂，必须靠协同系统才能完成。",
  },
};

// 生成齿轮 SVG path
function generateGearPath(cx: number, cy: number, outerR: number, innerR: number, teeth: number): string {
  const points: string[] = [];
  const angleStep = (Math.PI * 2) / teeth;
  const toothWidth = angleStep * 0.35;

  for (let i = 0; i < teeth; i++) {
    const baseAngle = i * angleStep;
    const a1 = baseAngle - toothWidth;
    const a2 = baseAngle - toothWidth * 0.6;
    const a3 = baseAngle + toothWidth * 0.6;
    const a4 = baseAngle + toothWidth;

    points.push(
      `${cx + innerR * Math.cos(a1)},${cy + innerR * Math.sin(a1)}`,
      `${cx + outerR * Math.cos(a2)},${cy + outerR * Math.sin(a2)}`,
      `${cx + outerR * Math.cos(a3)},${cy + outerR * Math.sin(a3)}`,
      `${cx + innerR * Math.cos(a4)},${cy + innerR * Math.sin(a4)}`,
    );
  }

  return `M${points[0]} L${points.slice(1).join(" L")} Z`;
}

interface SynergyDiagramProps {
  dark?: boolean;
}

export default function SynergyDiagram({ dark = false }: SynergyDiagramProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [cardPos, setCardPos] = useState<{ top: number; left: number; width: number } | null>(null);

  // 当 activeId 变化时，计算弹出卡片的位置（基于容器的 viewport 坐标）
  useEffect(() => {
    if (activeId && containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      setCardPos({
        top: rect.bottom - 25,
        left: rect.left,
        width: rect.width,
      });
    }
  }, [activeId]);

  const cx = 240;
  const cy = 175;
  const radius = 135;

  const positions = elements.map((_, i) => {
    const angle = (Math.PI * 2 * i) / 6 - Math.PI / 2;
    return {
      x: cx + radius * Math.cos(angle),
      y: cy + radius * Math.sin(angle),
    };
  });

  const svgHeight = 380;

  const nodeBg = dark ? "rgba(15,23,42,0.7)" : "white";
  const gridOpacity = dark ? 0.06 : 0.04;
  const subtitleColor = dark ? "rgba(255,255,255,0.45)" : "oklch(0.55 0.02 255)";

  const synergyRingColor = dark ? "rgba(96,165,250,0.2)" : "rgba(59,130,246,0.12)";

  // 中心齿轮参数
  const centerGearColor = dark ? "rgba(96,165,250,0.35)" : "rgba(59,130,246,0.25)";
  const centerTeeth = 24;
  const centerGearOuter = 72;
  const centerGearInner = 64;
  const centerGearPath = generateGearPath(cx, cy, centerGearOuter, centerGearInner, centerTeeth);

  // 节点小齿轮参数
  const nodeTeeth = 12;
  const nodeGearOuter = 38;
  const nodeGearInner = 33;

  // 获取当前 tooltip 内容
  let activeData: (Element | ExtraTooltip) | null = null;
  if (activeId) {
    const el = elements.find((e) => e.id === activeId);
    if (el) activeData = el;
    else if (extraTooltips[activeId]) activeData = extraTooltips[activeId];
  }

  const uid = dark ? "d" : "l";

  return (
    <div ref={containerRef} className="relative w-full max-w-[520px] mx-auto">
      {/* Title */}
      <div className="text-center mb-1">
        <h3 className={dark ? "text-sm font-bold text-white/80 tracking-wide" : "text-sm font-bold text-foreground tracking-wide"}
            style={{ fontFamily: '"Noto Serif SC", serif' }}>
          协同系统全景
        </h3>
        <p className={dark ? "text-[11px] text-white/35 mt-1" : "text-[11px] text-muted-foreground/60 mt-1"}>
          六大要素围绕共同目标联动运转
        </p>
      </div>

      {/* SVG 图表 */}
      <div className="relative w-full" style={{ aspectRatio: `480 / ${svgHeight}` }}>
        <svg
          ref={svgRef}
          viewBox={`0 0 480 ${svgHeight}`}
          className="w-full h-full"
          style={{ overflow: "visible", display: "block" }}
        >
          <defs>
            <filter id={`${uid}-glow`} x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id={`${uid}-glow-strong`} x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id={`${uid}-text-glow`} x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            {elements.map((el) => (
              <linearGradient key={el.id} id={`${uid}-grad-${el.id}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor={el.stroke} stopOpacity={0.8} />
                <stop offset="100%" stopColor={el.color} stopOpacity={0.4} />
              </linearGradient>
            ))}
          </defs>

          {/* Background subtle grid */}
          <g opacity={gridOpacity}>
            {[...Array(8)].map((_, i) => (
              <line key={`h${i}`} x1="0" y1={i * 50} x2="480" y2={i * 50} stroke={dark ? "white" : "currentColor"} strokeWidth="0.5" />
            ))}
            {[...Array(10)].map((_, i) => (
              <line key={`v${i}`} x1={i * 53} y1="0" x2={i * 53} y2={svgHeight} stroke={dark ? "white" : "currentColor"} strokeWidth="0.5" />
            ))}
          </g>

          {/* === 协同系统环 === */}
          <g
            className="cursor-pointer"
            onMouseEnter={() => setActiveId("synergy")}
            onMouseLeave={() => setActiveId(null)}
            onClick={() => setActiveId(activeId === "synergy" ? null : "synergy")}
          >
            <circle cx={cx} cy={cy} r="100" fill="none" stroke={synergyRingColor} strokeWidth="1.5" strokeDasharray="6 4"
              opacity={activeId === "synergy" ? 1 : 0.7} className="transition-opacity duration-300">
              <animateTransform attributeName="transform" type="rotate" from={`0 ${cx} ${cy}`} to={`360 ${cx} ${cy}`} dur="30s" repeatCount="indefinite" />
            </circle>
            <circle cx={cx} cy={cy} r="105" fill="none" stroke={synergyRingColor} strokeWidth="1" strokeDasharray="3 8"
              opacity={activeId === "synergy" ? 0.8 : 0.4} className="transition-opacity duration-300">
              <animateTransform attributeName="transform" type="rotate" from={`360 ${cx} ${cy}`} to={`0 ${cx} ${cy}`} dur="20s" repeatCount="indefinite" />
            </circle>
          </g>

          {/* === "协同系统"文字 === */}
          <g className="cursor-pointer"
            onMouseEnter={() => setActiveId("synergy")}
            onMouseLeave={() => setActiveId(null)}
            onClick={() => setActiveId(activeId === "synergy" ? null : "synergy")}
          >
            <text x={cx} y={cy + 82} textAnchor="middle"
              fill={dark ? "rgba(96,165,250,0.8)" : "rgba(59,130,246,0.7)"}
              fontSize="14" fontWeight="700" fontFamily="'Noto Sans SC', sans-serif" letterSpacing="0.25em"
              filter={`url(#${uid}-text-glow)`}
            >
              协同系统
              <animate attributeName="opacity" values="0.5;1;0.5" dur="4s" repeatCount="indefinite" />
            </text>
          </g>

          {/* === 连线：节点 → 中心 === */}
          {elements.map((el, i) => {
            const pos = positions[i];
            const isActive = activeId === el.id || activeId === null || activeId === "connection" || activeId === "synergy";
            return (
              <g key={`line-center-${i}`} opacity={isActive ? 1 : 0.15} className="transition-opacity duration-300 cursor-pointer"
                onMouseEnter={() => setActiveId("connection")}
                onMouseLeave={() => setActiveId(null)}
              >
                <line x1={pos.x} y1={pos.y} x2={cx} y2={cy} stroke={el.stroke} strokeWidth="1" strokeOpacity="0.35" strokeDasharray="4 3" />
                <circle r="3.5" fill={el.stroke} filter={`url(#${uid}-glow)`}>
                  <animateMotion dur={`${3 + i * 0.5}s`} repeatCount="indefinite" path={`M${pos.x},${pos.y} L${cx},${cy}`} />
                </circle>
              </g>
            );
          })}

          {/* === 中心节点：共同目标 + 齿轮 === */}
          <g className="cursor-pointer"
            onMouseEnter={() => setActiveId("center")}
            onMouseLeave={() => setActiveId(null)}
            onClick={() => setActiveId(activeId === "center" ? null : "center")}
          >
            <path d={centerGearPath} fill="none" stroke={centerGearColor} strokeWidth="2" opacity={0.8}>
              <animateTransform attributeName="transform" type="rotate" from={`0 ${cx} ${cy}`} to={`360 ${cx} ${cy}`} dur="35s" repeatCount="indefinite" />
            </path>
            <circle cx={cx} cy={cy} r="48" fill="none" stroke={`url(#${uid}-grad-people)`} strokeWidth="1">
              <animate attributeName="opacity" values="0.4;0.1;0.4" dur="3s" repeatCount="indefinite" />
            </circle>
            <circle cx={cx} cy={cy} r="36" fill="oklch(0.42 0.12 255)" stroke="oklch(0.50 0.14 255)" strokeWidth="2" filter={`url(#${uid}-glow-strong)`} />
            <text x={cx} y={cy + 1} textAnchor="middle" dominantBaseline="middle" fill="white" fontSize="14" fontWeight="bold" fontFamily="'Noto Sans SC', sans-serif">
              共同目标
            </text>
          </g>

          {/* === 六大要素节点 === */}
          {elements.map((el, i) => {
            const pos = positions[i];
            const isActive = activeId === el.id;
            const nodeOpacity = activeId === null || isActive || activeId === "connection" || activeId === "synergy" ? 1 : 0.3;
            const nodeGearPath = generateGearPath(pos.x, pos.y, nodeGearOuter, nodeGearInner, nodeTeeth);
            const nodeGearStroke = dark ? el.stroke : el.color;

            return (
              <g key={el.id} style={{ opacity: nodeOpacity, transition: 'opacity 0.3s ease' }}
                onMouseEnter={() => setActiveId(el.id)}
                onMouseLeave={() => setActiveId(null)}
                onClick={() => setActiveId(isActive ? null : el.id)}
              >
                <path d={nodeGearPath} fill="none" stroke={nodeGearStroke} strokeWidth="1.5"
                  opacity={isActive ? 0.6 : 0} style={{ transition: 'opacity 0.3s ease' }}>
                  <animateTransform attributeName="transform" type="rotate"
                    from={`360 ${pos.x} ${pos.y}`} to={`0 ${pos.x} ${pos.y}`}
                    dur={`${35 * centerTeeth / nodeTeeth}s`} repeatCount="indefinite" />
                </path>
                <circle cx={pos.x} cy={pos.y} r="38" fill={el.glow} opacity={isActive ? 0.4 : 0} style={{ transition: 'opacity 0.3s' }} />
                <circle cx={pos.x} cy={pos.y} r={28} fill={nodeBg} stroke={el.stroke} strokeWidth="2" filter={`url(#${uid}-glow)`} className="cursor-pointer" />
                <text x={pos.x} y={pos.y + 1} textAnchor="middle" dominantBaseline="middle"
                  fill={dark ? el.stroke : el.color} fontSize="14" fontWeight="bold" fontFamily="'Noto Sans SC', sans-serif">
                  {el.label}
                </text>
                <text x={pos.x} y={pos.y + 46} textAnchor="middle" fill={subtitleColor} fontSize="8" fontFamily="'Noto Sans SC', sans-serif">
                  {el.desc}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Rich tooltip card - 使用 Portal 渲染到 body，彻底避免 stacking context 遮挡 */}
      {createPortal(
        <div
          style={{
            position: 'fixed',
            left: cardPos ? `${cardPos.left}px` : 0,
            top: cardPos ? `${cardPos.top}px` : 0,
            width: cardPos ? `${cardPos.width}px` : '480px',
            padding: '2px 0',
            zIndex: 9999999,
            opacity: activeId && activeData && cardPos ? 1 : 0,
            transform: activeId && activeData && cardPos ? 'translateY(0)' : 'translateY(8px)',
            pointerEvents: activeId && activeData ? 'auto' : 'none',
            transition: 'opacity 0.25s ease, transform 0.25s ease',
          }}
        >
          {activeData && (() => {
            const d = activeData as Element & ExtraTooltip;
            const accentColor = d.color || '#3b82f6';

            // 统一浅色风格（无论 dark 模式）
            const cardBg = '#ffffff';
            const borderColor = `${accentColor}25`;
            const textPrimary = '#0f172a';
            const textSecondary = '#475569';
            const textMuted = '#94a3b8';
            const pillBg = `${accentColor}12`;
            const pillBorder = `${accentColor}30`;
            const conclusionBg = `${accentColor}0e`;
            const tipColor = '#16a34a';
            const iconBg = `${accentColor}12`;

          return (
            <div style={{
              background: cardBg,
              border: `1px solid ${borderColor}`,
              borderRadius: '14px',
              padding: '0',
              overflow: 'hidden',
              boxShadow: `0 12px 40px rgba(0,0,0,0.13), 0 2px 8px rgba(0,0,0,0.06), 0 0 0 1px ${accentColor}18`,
            }}>
              {/* 顶部彩色强调线 */}
              <div style={{
                height: '3px',
                background: `linear-gradient(90deg, ${accentColor}, ${accentColor}80)`,
              }} />

              <div style={{ padding: '14px 16px 14px' }}>

              {/* Header: icon + index + title + desc + dot */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                <div style={{
                  width: '36px', height: '36px', borderRadius: '10px',
                  background: iconBg,
                  border: `1px solid ${accentColor}20`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '17px', flexShrink: 0,
                }}>
                  {d.icon || '●'}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '5px' }}>
                    {d.index && (
                      <span style={{ fontSize: '10px', fontWeight: 700, color: accentColor, fontFamily: 'monospace', letterSpacing: '0.08em', opacity: 0.7 }}>
                        {d.index}
                      </span>
                    )}
                    <span style={{ fontSize: '15px', fontWeight: 800, color: textPrimary, fontFamily: '"Noto Sans SC", sans-serif', letterSpacing: '-0.01em' }}>
                      {d.title || d.label}
                    </span>
                  </div>
                  <div style={{ fontSize: '10px', color: textMuted, marginTop: '1px', letterSpacing: '0.03em' }}>
                    {d.desc}
                  </div>
                </div>
                <div style={{
                  width: '7px', height: '7px', borderRadius: '50%',
                  background: accentColor, flexShrink: 0,
                  boxShadow: `0 0 8px ${accentColor}80`,
                }} />
              </div>

              {/* Divider */}
              <div style={{ height: '1px', background: `linear-gradient(90deg, ${accentColor}20, transparent)`, marginBottom: '10px' }} />

              {/* Detail text */}
              <p style={{ fontSize: '12px', lineHeight: '1.75', color: textSecondary, marginBottom: '9px', fontFamily: '"Noto Sans SC", sans-serif' }}>
                {d.detail}
              </p>

              {/* Role */}
              {d.role && (
                <div style={{
                  background: `${accentColor}08`,
                  borderLeft: `3px solid ${accentColor}`,
                  borderRadius: '0 6px 6px 0',
                  padding: '6px 10px',
                  marginBottom: '9px',
                  fontSize: '12px',
                  color: textSecondary,
                  fontFamily: '"Noto Sans SC", sans-serif',
                }}>
                  <span style={{ fontWeight: 700, color: textPrimary }}>作用：</span>{d.role}
                </div>
              )}

              {/* If not + Conclusion 合并为同一行两列 */}
              {(d.ifNot && d.ifNot.length > 0 || d.conclusion) && (
                <div style={{ display: 'flex', gap: '8px', marginBottom: '9px', alignItems: 'flex-start' }}>

                  {/* 左：如果没有 */}
                  {d.ifNot && d.ifNot.length > 0 && (
                    <div style={{ flex: '0 0 auto' }}>
                      <div style={{ fontSize: '10px', fontWeight: 700, color: '#ef4444', marginBottom: '4px', letterSpacing: '0.05em' }}>
                        如果没有
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                        {d.ifNot.map((item: string) => (
                          <span key={item} style={{
                            fontSize: '11px', padding: '2px 8px', borderRadius: '20px',
                            background: '#fef2f2', border: '1px solid #fecaca',
                            color: '#dc2626',
                            fontFamily: '"Noto Sans SC", sans-serif',
                            whiteSpace: 'nowrap',
                          }}>
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* 分隔线 */}
                  {d.ifNot && d.ifNot.length > 0 && d.conclusion && (
                    <div style={{ width: '1px', background: `${accentColor}20`, alignSelf: 'stretch', flexShrink: 0, marginTop: '2px' }} />
                  )}

                  {/* 右：结论 */}
                  {d.conclusion && (
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: '10px', fontWeight: 700, color: accentColor, marginBottom: '4px', letterSpacing: '0.05em', opacity: 0.7 }}>
                        结论
                      </div>
                      <div style={{
                        background: conclusionBg,
                        border: `1px solid ${accentColor}20`,
                        borderRadius: '7px',
                        padding: '5px 10px',
                        fontSize: '12px',
                        fontWeight: 700,
                        color: accentColor,
                        fontFamily: '"Noto Sans SC", sans-serif',
                        letterSpacing: '0.01em',
                        lineHeight: '1.5',
                      }}>
                        {d.conclusion}
                      </div>
                    </div>
                  )}

                </div>
              )}

              {/* Tip */}
              {d.tip && (
                <p style={{ fontSize: '11px', color: tipColor, lineHeight: '1.65', fontFamily: '"Noto Sans SC", sans-serif', display: 'flex', gap: '4px', alignItems: 'flex-start' }}>
                  <span style={{ flexShrink: 0, fontWeight: 700 }}>✓</span>
                  <span>{d.tip}</span>
                </p>
              )}

              </div>
            </div>
          );
          })()}
        </div>,
        document.body
      )}
    </div>
  );
}

