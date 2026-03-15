/*
 * Design: Hero section with dark background, large serif title, main chain visualization
 * Style: Enterprise-grade with deep navy background, subtle grid pattern
 */
import { ArrowRight, ChevronDown } from "lucide-react";

const HERO_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663370522439/U8F62F4bKxsRDLuhcr9RH3/hero-bg-kScxhWtu4ZXvRGELhwVWnt.webp";

const chainSteps = [
  { label: "共同目标", type: "start" },
  { label: "组织系统", type: "normal" },
  { label: "三层结构", type: "normal" },
  { label: "核心模块", type: "normal" },
  { label: "组织能力", type: "normal" },
  { label: "组织结果", type: "end" },
];

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-[94vh] flex items-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={HERO_BG}
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#070d1a]/92 via-[#0c1629]/88 to-[#0a1628]/85" />
        {/* Subtle grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto py-24">
        <div className="max-w-4xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/[0.08] backdrop-blur-sm mb-10">
            <div className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
            <span className="text-xs font-medium text-white/60 tracking-wide">企业组织认知框架 · 内部培训与管理共识</span>
          </div>

          {/* Title */}
          <h1 className="text-5xl md:text-6xl lg:text-[4.5rem] font-black text-white leading-[1.1] mb-7 tracking-tight"
              style={{ fontFamily: '"Noto Serif SC", serif' }}>
            组织全景图
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-white/50 leading-relaxed max-w-2xl mb-5">
            从组织定义，到表层 / 中层 / 深层，再到结构、机制、流程、文化、人才、能力与结果的完整框架
          </p>

          {/* Definition card */}
          <div className="bg-white/[0.05] border border-white/[0.08] rounded-xl px-6 py-4 max-w-2xl mb-14 backdrop-blur-sm">
            <p className="text-[11px] text-white/40 font-semibold tracking-wider uppercase mb-1.5"
               style={{ fontFamily: '"JetBrains Mono", monospace' }}>
              CORE DEFINITION
            </p>
            <p className="text-[15px] text-white/85 leading-relaxed">
              组织，是为了实现共同目标，把人、职责、权力、流程、资源、机制连接起来的一套协同系统。
            </p>
          </div>

          {/* Main Chain */}
          <div>
            <p className="text-[10px] text-white/30 font-semibold tracking-[0.15em] uppercase mb-4"
               style={{ fontFamily: '"JetBrains Mono", monospace' }}>
              LOGIC CHAIN
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {chainSteps.map((step, i) => (
                <div key={step.label} className="flex items-center gap-2">
                  <div className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all duration-300 ${
                    step.type === "start"
                      ? "bg-amber-500/12 border-amber-500/25 text-amber-300"
                      : step.type === "end"
                      ? "bg-teal-500/12 border-teal-500/25 text-teal-300"
                      : "bg-white/[0.04] border-white/[0.08] text-white/65"
                  }`}>
                    {step.label}
                  </div>
                  {i < chainSteps.length - 1 && (
                    <ArrowRight className="w-3.5 h-3.5 text-white/20 shrink-0" />
                  )}
                </div>
              ))}
            </div>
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
