/*
 * Design: Hero section with dark background, large serif title, main chain visualization
 * Style: Enterprise-grade with deep navy background, subtle grid pattern
 * Layout: Left 55% text content + Right 45% SynergyDiagram (dark mode)
 * Framework: 8 steps full-width single row, hover shows floating popup card (fixed position, no overflow clip)
 * Animation: slide-up + fade-in, inspired by SideNav hover scale effect
 */
import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import SynergyDiagram from "@/components/SynergyDiagram";
import { SynergyCardContent } from "@/components/SynergyCard";

const HERO_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663370522439/U8F62F4bKxsRDLuhcr9RH3/hero-bg-kScxhWtu4ZXvRGELhwVWnt.webp";

// ── 协同系统各要素数据（与 SynergyDiagram 保持一致）──────────────────
const synergyElements = [
  {
    key: "共同目标",
    color: "#3b82f6",
    colorDim: "rgba(59,130,246,0.13)",
    colorBorder: "rgba(59,130,246,0.35)",
    colorText: "#93c5fd",
    index: "00",
    desc: "组织存在的前提",
    detail: "共同目标是组织存在的起点。如果没有共同目标，严格意义上就不会有组织。",
    role: "共同目标是整个协同系统的核心驱动力。",
    ifNot: ["各自为政", "方向分散", "资源内耗"],
    conclusion: "先有目标，才需要组织",
  },
  {
    key: "人",
    color: "#3b82f6",
    colorDim: "rgba(59,130,246,0.13)",
    colorBorder: "rgba(59,130,246,0.35)",
    colorText: "#93c5fd",
    index: "01",
    desc: "执行主体",
    detail: "组织的第一要素是人。没有人，所有结构、流程、制度都没有意义。但仅仅有人，还不是组织。",
    role: "人是组织的主体，是所有系统运转的承载者。",
    ifNot: ["职责模糊", "工作重叠", "推诿责任"],
    conclusion: "人是组织的第一要素",
  },
  {
    key: "职责",
    color: "#0ea5e9",
    colorDim: "rgba(14,165,233,0.13)",
    colorBorder: "rgba(14,165,233,0.35)",
    colorText: "#7dd3fc",
    index: "02",
    desc: "分工基础",
    detail: "职责解决的是「谁负责什么」的问题。销售负责客户，研发负责产品，生产负责制造。",
    role: "职责是组织分工的核心，让每个人知道自己该做什么。",
    ifNot: ["职责不清", "重复劳动", "互相推诿"],
    conclusion: "责权必须对等",
  },
  {
    key: "权力",
    color: "#8b5cf6",
    colorDim: "rgba(139,92,246,0.13)",
    colorBorder: "rgba(139,92,246,0.35)",
    colorText: "#c4b5fd",
    index: "03",
    desc: "执行保障",
    detail: "权力解决的是「谁有权做决定」的问题。如果只有职责没有权力，负责人必须事事请示。",
    role: "权力是职责得以执行的保障，没有权力的职责是空壳。",
    ifNot: ["事事请示", "有责无权", "组织低效"],
    conclusion: "职责越大，权力越匹配",
  },
  {
    key: "流程",
    color: "#14b8a6",
    colorDim: "rgba(20,184,166,0.13)",
    colorBorder: "rgba(20,184,166,0.35)",
    colorText: "#5eead4",
    index: "04",
    desc: "协作路径",
    detail: "流程解决的是「事情怎么流动」的问题。组织里很多事情是多人接力完成的。",
    role: "流程把复杂协作变成清晰路径，让多人协作有章可循。",
    ifNot: ["信息断点", "工作遗漏", "推诿责任"],
    conclusion: "把复杂协作变成清晰路径",
  },
  {
    key: "资源",
    color: "#f59e0b",
    colorDim: "rgba(245,158,11,0.13)",
    colorBorder: "rgba(245,158,11,0.35)",
    colorText: "#fcd34d",
    index: "05",
    desc: "物质基础",
    detail: "资源解决的是「事情用什么来完成」的问题。包括资金、设备、技术、数据、时间、人力。",
    role: "资源是组织运转的物质基础，没有资源再好的设计也无法执行。",
    ifNot: ["巧妇难为无米之炊", "执行力不足", "目标落空"],
    conclusion: "资源分配决定组织效率",
  },
  {
    key: "机制",
    color: "#ef4444",
    colorDim: "rgba(239,68,68,0.13)",
    colorBorder: "rgba(239,68,68,0.35)",
    colorText: "#fca5a5",
    index: "06",
    desc: "运行规则",
    detail: "机制解决的是「组织如何运转」的问题。包括目标机制、决策机制、协同机制、激励机制。",
    role: "机制让组织长期稳定运转，而不是靠个人推动。",
    ifNot: ["靠个人推动", "无绩效差别", "所有事找老板"],
    conclusion: "让组织长期稳定运转",
  },
  {
    key: "协同系统",
    color: "#0ea5e9",
    colorDim: "rgba(14,165,233,0.13)",
    colorBorder: "rgba(14,165,233,0.35)",
    colorText: "#7dd3fc",
    index: "08",
    desc: "组织的本质",
    detail: "协同系统是把人、职责、权力、流程、资源、机制连接起来，共同实现目标的整体。",
    role: "协同系统让复杂目标得以被一群人高效完成。",
    ifNot: ["各自为政", "协作断裂", "目标落空"],
    conclusion: "协同系统三大特征：分工清晰、接口明确、目标一致",
  },
];

// ── 定义句关键词（纯彩色高亮，无弹出卡片）──────────────────────────────
function DefinitionKeyword({ el }: { el: (typeof synergyElements)[0] }) {
  return (
    <span
      style={{
        color: el.color,
        fontWeight: 700,
        textShadow: `0 0 8px ${el.color}40`,
      }}
    >
      {el.key}
    </span>
  );
}

// ── 框架步骤 ────────────────────────────────────────────────────────────
const frameworkSteps = [
  { label: "共同目标驱动", items: ["共同目标"], color: "#f59e0b", colorDim: "rgba(245,158,11,0.13)", colorBorder: "rgba(245,158,11,0.35)", colorText: "#fcd34d" },
  { label: "组织系统定义", items: ["人", "职责", "权力", "流程", "资源", "机制", "协同系统"], color: "#38bdf8", colorDim: "rgba(56,189,248,0.12)", colorBorder: "rgba(56,189,248,0.3)", colorText: "#7dd3fc" },
  { label: "组织核心作用", items: ["分工", "协同", "决策", "复制"], color: "#a78bfa", colorDim: "rgba(167,139,250,0.12)", colorBorder: "rgba(167,139,250,0.3)", colorText: "#c4b5fd" },
  { label: "组织整体设计", items: ["部门划分", "权责配置", "管理层级", "协同关系"], color: "#34d399", colorDim: "rgba(52,211,153,0.12)", colorBorder: "rgba(52,211,153,0.3)", colorText: "#6ee7b7" },
  { label: "组织三层结构", items: ["表层结构", "中层机制", "深层文化"], color: "#fb923c", colorDim: "rgba(251,146,60,0.12)", colorBorder: "rgba(251,146,60,0.3)", colorText: "#fdba74" },
  { label: "组织六大模块", items: ["组织结构", "组织机制", "组织流程", "组织文化", "人才干部", "组织能力"], color: "#f472b6", colorDim: "rgba(244,114,182,0.12)", colorBorder: "rgba(244,114,182,0.3)", colorText: "#f9a8d4" },
  { label: "系统联动机制", items: ["结构承载", "机制驱动", "流程协同", "文化塑造", "人才承接"], color: "#60a5fa", colorDim: "rgba(96,165,250,0.12)", colorBorder: "rgba(96,165,250,0.3)", colorText: "#93c5fd" },
  { label: "组织结果输出", items: ["经营结果", "组织结果"], color: "#4ade80", colorDim: "rgba(74,222,128,0.13)", colorBorder: "rgba(74,222,128,0.35)", colorText: "#86efac" },
];

function FrameworkStep({ step, isLast }: { step: (typeof frameworkSteps)[0]; isLast: boolean }) {
  const [hovered, setHovered] = useState(false);
  const [popupPos, setPopupPos] = useState({ top: 0, left: 0 });
  const pillRef = useRef<HTMLDivElement>(null);
  const leaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleMouseEnter = () => {
    if (leaveTimer.current) clearTimeout(leaveTimer.current);
    if (pillRef.current) {
      const rect = pillRef.current.getBoundingClientRect();
      setPopupPos({ top: rect.bottom + 10, left: Math.max(8, rect.left - 8) });
    }
    setHovered(true);
  };
  const handleMouseLeave = () => {
    leaveTimer.current = setTimeout(() => setHovered(false), 120);
  };

  return (
    <div style={{ display: "flex", alignItems: "center", flexShrink: 0 }}>
      {/* Pill */}
      <div
        ref={pillRef}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          display: "inline-flex", alignItems: "center", gap: "7px",
          padding: "8px 16px", borderRadius: "24px",
          background: hovered ? step.colorDim : "rgba(255,255,255,0.05)",
          border: `1px solid ${hovered ? step.colorBorder : "rgba(255,255,255,0.1)"}`,
          cursor: "default", transition: "all 0.22s cubic-bezier(0.4,0,0.2,1)",
          userSelect: "none", backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)",
          whiteSpace: "nowrap",
          transform: hovered ? "scale(1.08) translateY(-2px)" : "scale(1) translateY(0)",
          boxShadow: hovered ? `0 8px 24px ${step.color}30, 0 0 0 1px ${step.colorBorder}` : "none",
        }}
      >
        <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: step.color, flexShrink: 0, boxShadow: `0 0 ${hovered ? "10px" : "4px"} ${step.color}90`, transition: "box-shadow 0.22s" }} />
        <span style={{ fontSize: "13px", fontWeight: 600, color: hovered ? step.colorText : "rgba(255,255,255,0.78)", fontFamily: '"Noto Sans SC", sans-serif', letterSpacing: "0.02em", transition: "color 0.22s" }}>
          {step.label}
        </span>
      </div>

      {/* Arrow — more visible, colored gradient */}
      {!isLast && (
        <div style={{ display: "flex", alignItems: "center", margin: "0 4px", flexShrink: 0 }}>
          <svg width="18" height="12" viewBox="0 0 18 12" fill="none">
            <defs>
              <linearGradient id={`arr-${step.label}`} x1="0" y1="0" x2="18" y2="0">
                <stop offset="0%" stopColor={step.color} stopOpacity="0.5" />
                <stop offset="100%" stopColor={frameworkSteps[frameworkSteps.indexOf(step) + 1]?.color || step.color} stopOpacity="0.7" />
              </linearGradient>
            </defs>
            <path d="M1 6H14M14 6L9 1M14 6L9 11" stroke={`url(#arr-${step.label})`} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      )}

      {/* Floating popup */}
      {hovered && (
        <div
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          style={{
            position: "fixed", top: `${popupPos.top}px`, left: `${popupPos.left}px`,
            zIndex: 99999, minWidth: "160px", maxWidth: "260px",
            padding: "14px 16px", borderRadius: "14px",
            background: "rgba(8, 16, 36, 0.92)",
            border: `1px solid ${step.colorBorder}`,
            backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
            boxShadow: `0 16px 48px rgba(0,0,0,0.5), 0 0 0 1px ${step.colorBorder}, 0 4px 16px ${step.color}20`,
            animation: "frameworkPopupIn 0.22s cubic-bezier(0.4,0,0.2,1) forwards",
          }}
        >
          <div style={{ position: "absolute", top: 0, left: "16px", right: "16px", height: "2px", borderRadius: "0 0 2px 2px", background: `linear-gradient(to right, ${step.color}, transparent)` }} />
          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
            {step.items.map((item, j) => (
              <span key={item} style={{ fontSize: "13px", padding: "4px 12px", borderRadius: "12px", background: step.colorDim, border: `1px solid ${step.colorBorder}`, color: step.colorText, fontFamily: '"Noto Sans SC", sans-serif', fontWeight: 500, whiteSpace: "nowrap", animation: `frameworkTagIn 0.2s ease ${j * 0.05}s both` }}>
                {item}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ── Main ────────────────────────────────────────────────────────────────
export default function HeroSection() {
  const [isWide, setIsWide] = useState(window.innerWidth >= 1024);

  useEffect(() => {
    const handler = () => setIsWide(window.innerWidth >= 1024);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);

  // Map keyword to synergyElements entry
  const kw = (key: string) => synergyElements.find((e) => e.key === key)!;

  return (
    <section id="hero" className="relative min-h-[94vh] flex items-center">
      <style>{`
        @keyframes frameworkPopupIn {
          from { opacity: 0; transform: translateY(8px) scale(0.96); }
          to   { opacity: 1; transform: translateY(0)   scale(1); }
        }
        @keyframes frameworkTagIn {
          from { opacity: 0; transform: translateY(5px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes defPopupIn {
          from { opacity: 0; transform: translateY(6px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0)   scale(1); }
        }
        @keyframes defTagIn {
          from { opacity: 0; transform: translateY(4px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      {/* Background */}
      <div className="absolute inset-0 overflow-hidden">
        <img src={HERO_BG} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-br from-[#070d1a]/92 via-[#0c1629]/88 to-[#0a1628]/85" />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`, backgroundSize: "60px 60px" }} />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full py-24">
        <div style={{ display: "flex", flexDirection: isWide ? "row" : "column", alignItems: isWide ? "flex-start" : "center", gap: isWide ? "4rem" : "2.5rem", padding: "0 3rem" }}>

          {/* Left */}
          <div style={{ flex: isWide ? "0 0 52%" : "1 1 100%", minWidth: 0, paddingTop: isWide ? "3rem" : "0" }}>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/[0.08] backdrop-blur-sm mb-8">
              <div className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
              <span className="text-xs font-medium text-white/60 tracking-wide">企业组织认知框架 · 内部培训与管理共识</span>
            </div>

            {/* Title */}
            <h1 className="font-black text-white leading-[1.1] mb-5 tracking-tight" style={{ fontFamily: '"Noto Serif SC", serif', fontSize: isWide ? "4.5rem" : "3rem" }}>
              组织全景图
            </h1>

            {/* Definition — keywords colored with hover popup */}
            <p style={{ fontSize: "15px", lineHeight: 1.9, color: "rgba(255,255,255,0.55)", marginBottom: "2rem", fontFamily: '"Noto Sans SC", sans-serif', whiteSpace: "nowrap" }}>
              组织，是为了实现{" "}
              <DefinitionKeyword el={kw("共同目标")} />
              ，把{" "}
              <DefinitionKeyword el={kw("人")} />
              、<DefinitionKeyword el={kw("职责")} />
              、<DefinitionKeyword el={kw("权力")} />
              、<DefinitionKeyword el={kw("流程")} />
              、<DefinitionKeyword el={kw("资源")} />
              、<DefinitionKeyword el={kw("机制")} />
              {" "}连接起来的一套{" "}
              <DefinitionKeyword el={kw("协同系统")} />
              。
            </p>
          </div>

          {/* Right: SynergyDiagram */}
          {isWide && (
            <div style={{ flex: "0 0 48%", maxWidth: "480px", marginTop: "-10px" }}>
              <SynergyDiagram dark={true} />
            </div>
          )}
        </div>

        {/* Framework steps — full width */}
        <div style={{ padding: "0 3rem 16px", marginTop: "0" }}>
          <div style={{ height: "1px", background: "linear-gradient(to right, transparent, rgba(255,255,255,0.08) 20%, rgba(255,255,255,0.08) 80%, transparent)", marginBottom: "14px" }} />

          {/* Framework title */}
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
            <div style={{ width: "3px", height: "26px", borderRadius: "2px", background: "linear-gradient(to bottom, #38bdf8, #a78bfa)", flexShrink: 0 }} />
            <div>
              <p style={{ fontSize: "16px", fontWeight: 700, color: "rgba(255,255,255,0.88)", fontFamily: '"Noto Sans SC", sans-serif', letterSpacing: "0.05em", lineHeight: 1.2 }}>
                组织全景图完整框架
              </p>
              <p style={{ fontSize: "10px", color: "rgba(255,255,255,0.28)", fontFamily: '"JetBrains Mono", monospace', letterSpacing: "0.12em", marginTop: "2px" }}>
                ORGANIZATIONAL PANORAMA · FULL FRAMEWORK
              </p>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "flex-start", gap: "0", flexWrap: "nowrap" }}>
            {frameworkSteps.map((step, i) => (
              <FrameworkStep key={step.label} step={step} isLast={i === frameworkSteps.length - 1} />
            ))}
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10">
        <span className="text-[11px] text-white/25 tracking-wider">向下滚动探索</span>
        <ChevronDown className="w-4 h-4 text-white/25 animate-bounce" />
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent z-[5]" />
    </section>
  );
}
