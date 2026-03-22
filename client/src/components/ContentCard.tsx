/*
 * ContentCard — 标准小卡片 / 内容卡片
 * 用途：网格中的独立内容卡片，支持展开/收起
 * 特征：圆角xl、色调背景、顶部强调线、图标+编号+标题+描述+标签+问题列表+结论
 */
import { type ComponentType } from "react";

export interface ContentCardTheme {
  cardBg: string;       // 卡片背景，如 "bg-sky-50/95"
  borderColor: string;  // 边框颜色，如 "border-sky-200"
  borderTop: string;    // 顶部强调线，如 "border-t-sky-400"
  iconBg: string;       // 图标背景，如 "bg-white shadow-sm"
  iconColor: string;    // 图标颜色，如 "text-sky-500"
  tagBg: string;        // 标签样式，如 "bg-sky-100 text-sky-700"
  numColor: string;     // 编号颜色，如 "text-sky-400"
  titleColor: string;   // 标题颜色，如 "text-sky-900"
  descColor: string;    // 描述颜色，如 "text-sky-800/75"
  checkColor: string;   // 结论颜色，如 "text-sky-600"
}

interface ContentCardProps {
  /** Lucide 图标组件 */
  icon: ComponentType<{ className?: string }>;
  /** 编号，如 "01" */
  num: string;
  /** 标题 */
  title: string;
  /** 描述文字 */
  desc: string;
  /** 作用说明（可选） */
  action?: string;
  /** 底部标签 */
  tag: string;
  /** "如果没有"问题列表（可选） */
  problems?: string[];
  /** ✓ 结论（可选） */
  conclusion?: string;
  /** 展开后详细说明（可选） */
  detail?: string;
  /** 展开后边界说明（可选） */
  boundary?: string;
  /** 是否展开 */
  expanded?: boolean;
  /** 展开/收起回调 */
  onToggle?: () => void;
  /** 颜色主题 */
  theme: ContentCardTheme;
  /** 额外 className */
  className?: string;
}

/** 预设颜色主题 */
export const cardThemes: Record<string, ContentCardTheme> = {
  sky: {
    cardBg: "bg-sky-50/95",
    borderColor: "border-sky-200",
    borderTop: "border-t-sky-400",
    iconBg: "bg-white shadow-sm",
    iconColor: "text-sky-500",
    tagBg: "bg-sky-100 text-sky-700",
    numColor: "text-sky-400",
    titleColor: "text-sky-900",
    descColor: "text-sky-800/75",
    checkColor: "text-sky-600",
  },
  blue: {
    cardBg: "bg-blue-50/95",
    borderColor: "border-blue-200",
    borderTop: "border-t-blue-400",
    iconBg: "bg-white shadow-sm",
    iconColor: "text-blue-500",
    tagBg: "bg-blue-100 text-blue-700",
    numColor: "text-blue-400",
    titleColor: "text-blue-900",
    descColor: "text-blue-800/75",
    checkColor: "text-blue-600",
  },
  amber: {
    cardBg: "bg-amber-50/95",
    borderColor: "border-amber-200",
    borderTop: "border-t-amber-400",
    iconBg: "bg-white shadow-sm",
    iconColor: "text-amber-500",
    tagBg: "bg-amber-100 text-amber-700",
    numColor: "text-amber-400",
    titleColor: "text-amber-900",
    descColor: "text-amber-800/75",
    checkColor: "text-amber-600",
  },
  teal: {
    cardBg: "bg-teal-50/95",
    borderColor: "border-teal-200",
    borderTop: "border-t-teal-400",
    iconBg: "bg-white shadow-sm",
    iconColor: "text-teal-500",
    tagBg: "bg-teal-100 text-teal-700",
    numColor: "text-teal-400",
    titleColor: "text-teal-900",
    descColor: "text-teal-800/75",
    checkColor: "text-teal-600",
  },
  orange: {
    cardBg: "bg-orange-50/95",
    borderColor: "border-orange-200",
    borderTop: "border-t-orange-400",
    iconBg: "bg-white shadow-sm",
    iconColor: "text-orange-500",
    tagBg: "bg-orange-100 text-orange-700",
    numColor: "text-orange-400",
    titleColor: "text-orange-900",
    descColor: "text-orange-800/75",
    checkColor: "text-orange-600",
  },
  violet: {
    cardBg: "bg-violet-50/95",
    borderColor: "border-violet-200",
    borderTop: "border-t-violet-400",
    iconBg: "bg-white shadow-sm",
    iconColor: "text-violet-500",
    tagBg: "bg-violet-100 text-violet-700",
    numColor: "text-violet-400",
    titleColor: "text-violet-900",
    descColor: "text-violet-800/75",
    checkColor: "text-violet-600",
  },
  indigo: {
    cardBg: "bg-indigo-50/95",
    borderColor: "border-indigo-200",
    borderTop: "border-t-indigo-400",
    iconBg: "bg-white shadow-sm",
    iconColor: "text-indigo-500",
    tagBg: "bg-indigo-100 text-indigo-700",
    numColor: "text-indigo-400",
    titleColor: "text-indigo-900",
    descColor: "text-indigo-800/75",
    checkColor: "text-indigo-600",
  },
};

export default function ContentCard({
  icon: Icon,
  num,
  title,
  desc,
  action,
  tag,
  problems,
  conclusion,
  detail,
  boundary,
  expanded = false,
  onToggle,
  theme,
  className = "",
}: ContentCardProps) {
  return (
    <div
      onClick={onToggle}
      className={`rounded-xl ${theme.cardBg} border ${theme.borderColor} p-4 flex flex-col relative transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 ${
        onToggle ? "cursor-pointer" : ""
      } ${className}`}
    >
      {/* 顶部强调线 */}
      <div className={`absolute top-0 left-0 right-0 h-[3px] ${theme.borderTop}`} />

      {/* 图标 + 编号 + 标题 */}
      <div className="flex gap-3 mb-3 pt-1">
        <div className={`w-9 h-9 rounded-lg ${theme.iconBg} flex items-center justify-center flex-shrink-0`}>
          <Icon className={`w-4 h-4 ${theme.iconColor}`} />
        </div>
        <div>
          <p className={`text-xs font-bold ${theme.numColor}`}>{num}</p>
          <h4 className={`text-sm font-bold ${theme.titleColor}`}>{title}</h4>
        </div>
      </div>

      {/* 描述 */}
      <p className={`text-xs leading-relaxed ${theme.descColor} mb-2`}>{desc}</p>

      {/* 作用（可选） */}
      {action && (
        <p className={`text-xs leading-relaxed ${theme.descColor} mb-3`}>
          <span className="font-semibold">作用：</span>{action}
        </p>
      )}

      {/* 问题列表（可选） */}
      {problems && problems.length > 0 && (
        <div className="mb-3">
          <p className="text-[10px] font-bold text-foreground/40 mb-2 tracking-wide">主要包含</p>
          <div className="flex flex-wrap gap-1.5">
            {problems.map((p, pi) => (
              <span
                key={pi}
                className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-medium ${theme.tagBg} border ${theme.borderColor}`}
              >
                {p}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* 标签 + 结论 */}
      <div className="mt-auto space-y-2">
        <div className={`inline-block px-2 py-0.5 rounded-full text-xs font-semibold ${theme.tagBg}`}>
          {tag}
        </div>
        {conclusion && (
          <p className={`text-xs font-semibold ${theme.checkColor} flex items-start gap-1 pt-2 border-t border-current/10`}>
            <span className="flex-shrink-0">✓</span>
            <span>{conclusion}</span>
          </p>
        )}
      </div>

      {/* 展开内容（可选） */}
      {expanded && (detail || boundary) && (
        <div className="mt-4 pt-3 border-t border-current/10 space-y-2.5">
          {detail && (
            <p className="text-sm text-foreground/75 leading-relaxed">{detail}</p>
          )}
          {boundary && (
            <div className="bg-muted/40 rounded-lg px-3.5 py-2.5">
              <p className="text-[11px] font-semibold text-muted-foreground/60 mb-0.5">边界说明</p>
              <p className="text-xs text-muted-foreground leading-relaxed">{boundary}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
