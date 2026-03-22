import { useState, useEffect } from "react";
import {
  Target,
  Crosshair,
  BookOpen,
  Layers,
  LayoutGrid,
  Link2,
  Gem,
  TrendingUp,
} from "lucide-react";

const sections = [
  { id: "hero", line1: "组织", line2: "全景", Icon: Target },
  { id: "org-goal", line1: "组织", line2: "目标", Icon: Crosshair },
  { id: "definition", line1: "组织", line2: "定义", Icon: BookOpen },
  { id: "three-layers", line1: "组织", line2: "三层", Icon: Layers },
  { id: "six-modules", line1: "关键", line2: "模块", Icon: LayoutGrid },
  { id: "linkage", line1: "联动", line2: "运行", Icon: Link2 },
  { id: "results", line1: "组织", line2: "能力", Icon: Gem },
  { id: "results-end", line1: "经营", line2: "结果", Icon: TrendingUp },
];

export default function SideNav() {
  const [active, setActive] = useState("hero");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [pastHero, setPastHero] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? (scrollY / docHeight) * 100 : 0);

      const heroEl = document.getElementById("hero");
      if (heroEl) {
        setPastHero(scrollY > heroEl.offsetHeight * 0.5);
      }

      const offset = scrollY + 250;
      const resultsEl = document.getElementById("results");
      if (resultsEl) {
        const resultsMid = resultsEl.offsetTop + resultsEl.offsetHeight * 0.5;
        if (offset >= resultsMid) {
          setActive("results-end");
          return;
        }
      }

      for (let i = sections.length - 1; i >= 0; i--) {
        if (sections[i].id === "results-end") continue;
        const el = document.getElementById(sections[i].id);
        if (el && el.offsetTop <= offset) {
          setActive(sections[i].id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    if (id === "results-end") {
      const el = document.getElementById("results");
      if (el) {
        const target = el.offsetTop + el.offsetHeight * 0.5;
        window.scrollTo({ top: target, behavior: "smooth" });
      }
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const activeIdx = sections.findIndex((s) => s.id === active);

  return (
    <>
      {/* Top progress bar */}
      <div className="fixed top-0 left-0 right-0 z-[60] h-0.5 bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-primary via-chart-3 to-chart-4 transition-all duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Side navigation — icon + text, translucent */}
      <nav
        className={`fixed left-0 top-1/2 -translate-y-1/2 z-50 hidden lg:block transition-all duration-500 ${
          pastHero
            ? "opacity-100 translate-x-0"
            : "opacity-0 -translate-x-4 pointer-events-none"
        }`}
      >
        <div
          className="relative flex flex-col items-stretch gap-1 rounded-2xl py-3 px-2"
          style={{
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            background: "rgba(255, 255, 255, 0.65)",
            border: "1px solid rgba(148, 163, 184, 0.15)",
            boxShadow:
              "0 8px 32px rgba(0, 0, 0, 0.08), 0 2px 8px rgba(0, 0, 0, 0.04), inset 0 1px 0 rgba(255,255,255,0.6)",
          }}
        >
          {/* Vertical connecting line */}
          <div
            className="absolute"
            style={{
              left: "6px",
              top: "32px",
              bottom: "32px",
              width: "2px",
              background: "rgba(148, 163, 184, 0.1)",
              borderRadius: "1px",
            }}
          />
          {/* Active progress line */}
          <div
            className="absolute transition-all duration-500 ease-out"
            style={{
              left: "6px",
              top: "32px",
              width: "2px",
              height:
                activeIdx > 0
                  ? `${(activeIdx / (sections.length - 1)) * 100}%`
                  : "0%",
              maxHeight: "calc(100% - 64px)",
              background:
                "linear-gradient(to bottom, rgba(37, 99, 235, 0.7), rgba(37, 99, 235, 0.25))",
              borderRadius: "1px",
            }}
          />

          {sections.map((s, i) => {
            const isActive = active === s.id;
            const isPast = i <= activeIdx;
            const isHovered = hoveredId === s.id;
            const IconComp = s.Icon;

            const iconColor = isActive
              ? "rgba(255, 255, 255, 1)"
              : isPast
                ? "rgba(37, 99, 235, 0.7)"
                : "rgba(100, 116, 139, 0.4)";

            const textColor = isActive
              ? "rgba(37, 99, 235, 1)"
              : isPast
                ? "rgba(37, 99, 235, 0.65)"
                : "rgba(100, 116, 139, 0.45)";

            // Hover: scale 1.3x with floating effect
            // Active: slightly enlarged
            // Normal: default size
            const scale = isHovered ? 1.3 : isActive ? 1.05 : 1;

            return (
              <button
                key={s.id}
                onClick={() => scrollTo(s.id)}
                onMouseEnter={() => setHoveredId(s.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="group relative z-10 flex items-center gap-2 rounded-xl"
                style={{
                  padding: "6px 10px 6px 12px",
                  background: isHovered
                    ? "rgba(37, 99, 235, 0.1)"
                    : isActive
                      ? "rgba(37, 99, 235, 0.08)"
                      : "transparent",
                  border: isHovered
                    ? "1px solid rgba(37, 99, 235, 0.25)"
                    : isActive
                      ? "1px solid rgba(37, 99, 235, 0.15)"
                      : "1px solid transparent",
                  transform: `scale(${scale})`,
                  transformOrigin: "left center",
                  transition: "all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)",
                  boxShadow: isHovered
                    ? "0 8px 24px rgba(37, 99, 235, 0.2), 0 4px 12px rgba(37, 99, 235, 0.1)"
                    : isActive
                      ? "0 2px 8px rgba(37, 99, 235, 0.1)"
                      : "none",
                  zIndex: isHovered ? 20 : 10,
                }}
              >
                {/* Icon circle */}
                <div
                  className="flex items-center justify-center shrink-0 rounded-lg"
                  style={{
                    width: "26px",
                    height: "26px",
                    background: isActive
                      ? "linear-gradient(135deg, rgba(37, 99, 235, 1), rgba(59, 130, 246, 0.9))"
                      : isHovered
                        ? "rgba(37, 99, 235, 0.15)"
                        : isPast
                          ? "rgba(37, 99, 235, 0.06)"
                          : "rgba(148, 163, 184, 0.06)",
                    boxShadow: isActive
                      ? "0 2px 8px rgba(37, 99, 235, 0.35)"
                      : "none",
                    transition: "all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)",
                  }}
                >
                  <IconComp
                    size={13}
                    strokeWidth={isActive ? 2.5 : isHovered ? 2.2 : 2}
                    color={isHovered && !isActive ? "rgba(37, 99, 235, 0.85)" : iconColor}
                    className="transition-colors duration-300"
                  />
                </div>

                {/* Text labels */}
                <div className="flex flex-col items-start leading-none">
                  <span
                    style={{
                      fontSize: "9px",
                      fontWeight: isActive ? 700 : isHovered ? 600 : isPast ? 500 : 400,
                      color: isHovered && !isActive ? "rgba(37, 99, 235, 0.9)" : textColor,
                      letterSpacing: "0.05em",
                      transition: "all 0.3s ease",
                    }}
                  >
                    {s.line1}
                  </span>
                  <span
                    style={{
                      fontSize: "9px",
                      fontWeight: isActive ? 700 : isHovered ? 600 : isPast ? 500 : 400,
                      color: isHovered && !isActive ? "rgba(37, 99, 235, 0.9)" : textColor,
                      letterSpacing: "0.05em",
                      marginTop: "2px",
                      transition: "all 0.3s ease",
                    }}
                  >
                    {s.line2}
                  </span>
                </div>

                {/* Active indicator bar — right side glow */}
                {isActive && (
                  <div
                    className="absolute -right-0.5 top-1/2 -translate-y-1/2 rounded-full"
                    style={{
                      width: "3px",
                      height: "16px",
                      background: "linear-gradient(to bottom, rgba(37, 99, 235, 0.8), rgba(59, 130, 246, 0.5))",
                      boxShadow: "0 0 8px rgba(37, 99, 235, 0.4)",
                    }}
                  />
                )}

                {/* Hover glow ring effect */}
                {isHovered && (
                  <div
                    className="absolute inset-0 rounded-xl pointer-events-none"
                    style={{
                      boxShadow: "inset 0 0 0 1px rgba(37, 99, 235, 0.1)",
                      background: "linear-gradient(135deg, rgba(37, 99, 235, 0.03), rgba(59, 130, 246, 0.06))",
                    }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
