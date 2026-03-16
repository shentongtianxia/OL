/*
 * Design: Results output section with two-column layout
 * Left: Business results, Right: Organization results
 * Bottom: Summary statement
 */
import { TrendingUp, BarChart3, Users, ShieldCheck, Truck, DollarSign, Target, UserMinus, Handshake, GraduationCap, BookCopy, Expand, type LucideIcon } from "lucide-react";
import SectionHeader from "../SectionHeader";
import { useScrollReveal } from "@/hooks/useScrollReveal";

interface ResultItem {
  icon: LucideIcon;
  label: string;
  desc: string;
}

const businessResults: ResultItem[] = [
  { icon: Users, label: "客户增长", desc: "客户数量和质量持续提升" },
  { icon: BarChart3, label: "收入增长", desc: "营收规模稳步扩大" },
  { icon: DollarSign, label: "毛利改善", desc: "盈利能力持续优化" },
  { icon: ShieldCheck, label: "品质稳定", desc: "产品和服务质量可靠" },
  { icon: Truck, label: "交付改善", desc: "交付效率和准时率提升" },
  { icon: TrendingUp, label: "现金效率提升", desc: "资金周转和使用效率提高" },
];

const orgResults: ResultItem[] = [
  { icon: Target, label: "结果确定性提升", desc: "组织产出更加可预期" },
  { icon: UserMinus, label: "对能人的依赖下降", desc: "系统能力替代个人依赖" },
  { icon: Handshake, label: "跨部门协同增强", desc: "部门墙降低，协作更顺畅" },
  { icon: GraduationCap, label: "人才成长加快", desc: "组织培养人才的速度提升" },
  { icon: BookCopy, label: "经验可复制", desc: "成功模式可以系统性推广" },
  { icon: Expand, label: "组织可扩张", desc: "组织具备规模化扩展能力" },
];

function ResultCard({
  title,
  subtitle,
  items,
  iconBg,
  iconColor,
  headerIcon: HeaderIcon,
  itemBg,
  itemBorder,
  itemHoverBg,
  itemHoverBorder,
  itemIconColor,
  itemTextColor,
  itemDescColor,
  borderColor,
}: {
  title: string;
  subtitle: string;
  items: ResultItem[];
  iconBg: string;
  iconColor: string;
  headerIcon: LucideIcon;
  itemBg: string;
  itemBorder: string;
  itemHoverBg: string;
  itemHoverBorder: string;
  itemIconColor: string;
  itemTextColor: string;
  itemDescColor: string;
  borderColor: string;
}) {
  return (
    <div className={`bg-white rounded-xl border ${borderColor} p-6 hover:shadow-lg transition-shadow duration-300`}>
      <div className="flex items-center gap-3 mb-5">
        <div className={`w-9 h-9 rounded-lg ${iconBg} flex items-center justify-center`}>
          <HeaderIcon className={`w-4.5 h-4.5 ${iconColor}`} />
        </div>
        <div>
          <h3 className="text-lg font-bold text-foreground">{title}</h3>
          <p className="text-xs text-muted-foreground">{subtitle}</p>
        </div>
      </div>
      <div className="space-y-2">
        {items.map((item, i) => {
          const Icon = item.icon;
          return (
            <div
              key={i}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg ${itemBg} border ${itemBorder} hover:${itemHoverBg} hover:${itemHoverBorder} transition-all duration-200 group`}
            >
              <Icon className={`w-4 h-4 ${itemIconColor} shrink-0`} />
              <div className="flex-1 flex items-center gap-2 flex-wrap">
                <span className={`text-sm font-semibold ${itemTextColor}`}>{item.label}</span>
                <span className={`text-xs ${itemDescColor} opacity-0 group-hover:opacity-100 transition-opacity duration-200`}>
                  {item.desc}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function ResultsSection() {
  const ref1 = useScrollReveal();
  const ref2 = useScrollReveal();
  const ref3 = useScrollReveal();

  return (
    <section id="results" className="py-20 bg-background">
      <div className="container mx-auto">
        <div ref={ref1} className="scroll-reveal">
          <SectionHeader
            number="05"
            icon={<TrendingUp className="w-5 h-5 text-white" />}
            iconBg="bg-amber-600"
            title="结果输出"
            subtitle="组织建设最终要落到结果上：经营结果和组织结果"
          />
        </div>

        {/* Two column results */}
        <div ref={ref2} className="scroll-reveal grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
          <ResultCard
            title="经营结果"
            subtitle="组织能力驱动的业务产出"
            items={businessResults}
            headerIcon={BarChart3}
            iconBg="bg-amber-100"
            iconColor="text-amber-600"
            itemBg="bg-amber-50/40"
            itemBorder="border-amber-100/50"
            itemHoverBg="bg-amber-50"
            itemHoverBorder="border-amber-200"
            itemIconColor="text-amber-500"
            itemTextColor="text-amber-900"
            itemDescColor="text-amber-600/50"
            borderColor="border-amber-200/50"
          />
          <ResultCard
            title="组织结果"
            subtitle="组织系统自身的能力提升"
            items={orgResults}
            headerIcon={Target}
            iconBg="bg-teal-100"
            iconColor="text-teal-600"
            itemBg="bg-teal-50/40"
            itemBorder="border-teal-100/50"
            itemHoverBg="bg-teal-50"
            itemHoverBorder="border-teal-200"
            itemIconColor="text-teal-500"
            itemTextColor="text-teal-900"
            itemDescColor="text-teal-600/50"
            borderColor="border-teal-200/50"
          />
        </div>

        {/* Final summary */}
        <div ref={ref3} className="scroll-reveal">
          <div className="bg-gradient-to-r from-[#0f172a] to-[#1e293b] rounded-xl p-8 md:p-10 text-center shadow-xl relative overflow-hidden">
            {/* Subtle pattern */}
            <div
              className="absolute inset-0 opacity-[0.03]"
              style={{
                backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)`,
                backgroundSize: "24px 24px",
              }}
            />
            <div className="relative z-10">
              <p className="text-[10px] text-white/30 font-semibold tracking-[0.2em] uppercase mb-5"
                 style={{ fontFamily: '"JetBrains Mono", monospace' }}>
                ULTIMATE GOAL
              </p>
              <p className="text-xl md:text-2xl font-bold text-white leading-relaxed max-w-3xl mx-auto"
                 style={{ fontFamily: '"Noto Serif SC", serif' }}>
                组织的最高目标，不是管理本身，<br className="hidden sm:block" />
                而是让一群人高效协同、持续做成复杂事情。
              </p>
              <div className="mt-8 flex justify-center gap-10">
                <div className="text-center">
                  <div className="w-2 h-2 rounded-full bg-amber-400 mx-auto mb-2" />
                  <span className="text-[11px] text-white/35">经营结果</span>
                </div>
                <div className="text-center">
                  <div className="w-2 h-2 rounded-full bg-teal-400 mx-auto mb-2" />
                  <span className="text-[11px] text-white/35">组织结果</span>
                </div>
                <div className="text-center">
                  <div className="w-2 h-2 rounded-full bg-white/50 mx-auto mb-2" />
                  <span className="text-[11px] text-white/35">持续进化</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
