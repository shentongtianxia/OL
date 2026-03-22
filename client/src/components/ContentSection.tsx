/*
 * ContentSection — 标准大卡片 / 内容区块容器
 * 用途：包裹一组相关内容的外层容器
 * 特征：圆角2xl、可选点阵纹理、顶部渐变强调线、大图标+英文标签+中文标题+副标题
 */
import { type ReactNode } from "react";

interface ContentSectionProps {
  /** Lucide 图标 JSX */
  icon: ReactNode;
  /** 图标容器渐变 class，如 "from-primary via-blue-500 to-sky-500" */
  iconGradient: string;
  /** 图标阴影 class，如 "shadow-primary/20"，默认 "shadow-primary/20" */
  iconShadow?: string;
  /** 图标 ring class，如 "ring-primary/10"，默认 "ring-primary/10" */
  iconRing?: string;
  /** 英文标签（大写），如 "FUNDAMENTAL FUNCTIONS" */
  label: string;
  /** 英文标签颜色 class，如 "text-primary/50"，默认 "text-primary/50" */
  labelColor?: string;
  /** 中文标题（支持 JSX 高亮） */
  title: ReactNode;
  /** 副标题（支持 JSX 高亮） */
  subtitle: ReactNode;
  /** 顶部渐变色条 class，如 "from-sky-400 via-blue-500 to-teal-400" */
  accentLine: string;
  /** 背景渐变尾色，如 "to-blue-50/30"，默认 "to-blue-50/30" */
  bgTail?: string;
  /** 是否显示点阵纹理，默认 true */
  dotTexture?: boolean;
  /** 分隔线渐变 class，如 "from-primary/20 via-sky-400/20"，默认 "from-primary/20 via-sky-400/20" */
  dividerGradient?: string;
  /** 内部内容 */
  children: ReactNode;
  /** 标题右侧额外内容 */
  rightContent?: ReactNode;
  /** 额外的外层 className */
  className?: string;
}

export default function ContentSection({
  icon,
  iconGradient,
  iconShadow = "shadow-primary/20",
  iconRing = "ring-primary/10",
  label,
  labelColor = "text-primary/50",
  title,
  subtitle,
  accentLine,
  bgTail = "to-blue-50/30",
  dotTexture = true,
  dividerGradient = "from-primary/20 via-sky-400/20",
  children,
  rightContent,
  className = "",
}: ContentSectionProps) {
  return (
    <div className={`relative bg-gradient-to-br from-slate-50 via-white ${bgTail} rounded-2xl p-6 sm:p-8 pb-10 border border-slate-200/80 shadow-sm ${className}`}>
      {/* 可选点阵纹理 */}
      {dotTexture && (
        <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
          <div
            className="absolute inset-0 opacity-[0.25]"
            style={{
              backgroundImage: "radial-gradient(circle, #cbd5e1 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />
        </div>
      )}

      {/* 顶部渐变强调线 */}
      <div className={`absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r ${accentLine} rounded-t-2xl`} />

      <div className="relative">
        {/* 头部区域 */}
        <div className="mb-6">
          <div className="flex items-center gap-4 mb-3">
            <div
              className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${iconGradient} flex items-center justify-center shadow-lg ${iconShadow} ring-4 ${iconRing}`}
            >
              {icon}
            </div>
            <div>
              <p
                className={`text-[10px] ${labelColor} font-bold tracking-[0.2em] uppercase mb-1`}
                style={{ fontFamily: '"JetBrains Mono", monospace' }}
              >
                {label}
              </p>
              <h3 className="text-xl sm:text-2xl font-extrabold text-foreground tracking-tight">
                {title}
              </h3>
            </div>
          </div>
          {rightContent ? (
            <div className="flex flex-col lg:flex-row lg:items-start gap-4">
              <div className="lg:flex-1">
                <div className="pl-16">
                  <p className="text-sm text-muted-foreground leading-relaxed">{subtitle}</p>
                  <div className={`mt-3 h-px bg-gradient-to-r ${dividerGradient} to-transparent w-2/3`} />
                </div>
              </div>
              <div className="lg:w-[42%] shrink-0">
                {rightContent}
              </div>
            </div>
          ) : (
            <div className="pl-16">
              <p className="text-sm text-muted-foreground leading-relaxed">{subtitle}</p>
              <div className={`mt-3 h-px bg-gradient-to-r ${dividerGradient} to-transparent w-2/3`} />
            </div>
          )}
        </div>

        {/* 内部内容 */}
        {children}
      </div>
    </div>
  );
}
