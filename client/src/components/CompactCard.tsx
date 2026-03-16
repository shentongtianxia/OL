/*
 * CompactCard — 标准紧凑卡片 / 小型信息卡片
 * 用途：网格中的小型信息展示卡片，如"七个核心问题"
 * 特征：居中布局、编号徽章、图标+文字+副文字
 */
import { type ComponentType } from "react";

interface CompactCardProps {
  /** Lucide 图标组件 */
  icon: ComponentType<{ className?: string }>;
  /** 编号（数字） */
  num: number;
  /** 主文字 */
  text: string;
  /** 副文字 */
  sub: string;
  /** 图标容器样式，默认 "bg-primary/8" */
  iconBg?: string;
  /** 图标颜色，默认 "text-primary" */
  iconColor?: string;
  /** 编号徽章渐变，默认 "from-primary to-blue-600" */
  badgeGradient?: string;
  /** 卡片背景渐变，默认 "from-blue-50/80 via-white to-slate-50/50" */
  cardBg?: string;
  /** 卡片边框，默认 "border-blue-200/60" */
  borderColor?: string;
  /** 顶部线渐变，默认 "via-primary/30" */
  topLineColor?: string;
  /** 额外 className */
  className?: string;
}

export default function CompactCard({
  icon: Icon,
  num,
  text,
  sub,
  iconBg = "bg-primary/8",
  iconColor = "text-primary",
  badgeGradient = "from-primary to-blue-600",
  cardBg = "from-blue-50/80 via-white to-slate-50/50",
  borderColor = "border-blue-200/60",
  topLineColor = "via-primary/30",
  className = "",
}: CompactCardProps) {
  return (
    <div
      className={`group relative flex flex-col items-center text-center p-5 rounded-xl bg-gradient-to-b ${cardBg} border ${borderColor} cursor-default ${className}`}
    >
      {/* 顶部细线 */}
      <div className={`absolute top-0 left-3 right-3 h-[2px] rounded-full bg-gradient-to-r from-transparent ${topLineColor} to-transparent`} />

      {/* 编号徽章 */}
      <span
        className={`absolute -top-2.5 -right-1.5 w-6 h-6 rounded-full bg-gradient-to-br ${badgeGradient} text-white text-[10px] font-bold flex items-center justify-center shadow-md ring-2 ring-white`}
      >
        {num}
      </span>

      {/* 图标 */}
      <div className={`w-10 h-10 rounded-xl ${iconBg} flex items-center justify-center mb-2.5 transition-all duration-300`}>
        <Icon className={`w-5 h-5 ${iconColor}`} />
      </div>

      {/* 主文字 */}
      <p className="text-xs font-bold text-foreground leading-tight mb-1">{text}</p>

      {/* 副文字 */}
      <p className="text-[10px] text-muted-foreground/70 font-medium">{sub}</p>
    </div>
  );
}
