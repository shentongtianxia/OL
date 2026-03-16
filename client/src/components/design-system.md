# 组织全景图 — 设计系统规范

## 概述

本设计系统定义了页面中三种标准卡片组件的视觉规范和使用方式，确保全站风格统一。

---

## 1. ContentSection（大卡片 / 内容区块容器）

**用途：** 包裹一组相关内容的外层容器，如"四个基本作用"、"七个核心问题"等。

### 视觉规范

| 属性 | 值 |
|------|------|
| 圆角 | `rounded-2xl` (16px) |
| 背景 | 渐变：`from-slate-50 via-white to-{accent}-50/30` |
| 边框 | `border border-slate-200/80` |
| 阴影 | `shadow-sm` |
| 内边距 | `p-6 sm:p-8` |
| 顶部强调线 | 3px 渐变色条 `bg-gradient-to-r` |
| 纹理 | 可选点阵纹理 `radial-gradient(circle, #cbd5e1 1px, transparent 1px)` 28px间距 |

### 头部结构

| 元素 | 规范 |
|------|------|
| 图标容器 | 48x48 `rounded-2xl` 渐变背景 + 阴影 + ring |
| 英文标签 | `text-[10px]` JetBrains Mono `tracking-[0.2em] uppercase` |
| 中文标题 | `text-xl sm:text-2xl font-extrabold` 关键词渐变色 |
| 副标题 | `text-sm text-muted-foreground` 关键词 `font-semibold` |
| 分隔线 | `h-px` 渐变 `w-2/3` |

### Props

```typescript
interface ContentSectionProps {
  icon: React.ReactNode;        // Lucide 图标
  iconGradient: string;         // 图标容器渐变 class
  iconShadow: string;           // 图标阴影 class
  iconRing: string;             // 图标 ring class
  label: string;                // 英文标签（大写）
  labelColor: string;           // 英文标签颜色 class
  title: React.ReactNode;       // 中文标题（支持 JSX 高亮）
  subtitle: React.ReactNode;    // 副标题（支持 JSX 高亮）
  accentLine: string;           // 顶部渐变色条 class
  dotTexture?: boolean;         // 是否显示点阵纹理（默认 true）
  children: React.ReactNode;    // 内部内容
}
```

---

## 2. ContentCard（小卡片 / 内容卡片）

**用途：** 网格中的独立内容卡片，如"分工/协同/决策/复制"。支持展开/收起。

### 视觉规范

| 属性 | 值 |
|------|------|
| 圆角 | `rounded-xl` (12px) |
| 背景 | 色调浅色：`bg-{color}-50/95` |
| 边框 | `border border-{color}-200` |
| 顶部强调线 | 3px `border-t-{color}-400` |
| 内边距 | `p-4` |
| 悬停 | `hover:shadow-md hover:-translate-y-0.5` |
| 过渡 | `transition-all duration-300` |

### 内部结构

| 元素 | 规范 |
|------|------|
| 图标容器 | 36x36 `rounded-lg bg-white shadow-sm` |
| 编号 | `text-xs font-bold text-{color}-400` |
| 标题 | `text-sm font-bold text-{color}-900` |
| 描述 | `text-xs leading-relaxed text-{color}-800/75` |
| 标签 | `px-2 py-0.5 rounded-full text-xs font-semibold bg-{color}-100 text-{color}-700` |
| 问题列表 | 红色胶囊标签 `bg-red-50 text-red-600 border-red-200/60` |
| 结论 | `text-xs font-semibold text-{color}-600` 带 ✓ 前缀 |

### Props

```typescript
interface ContentCardProps {
  icon: React.ComponentType<{ className?: string }>;
  num: string;                  // 编号如 "01"
  title: string;                // 标题
  desc: string;                 // 描述文字
  action?: string;              // "作用：xxx"
  tag: string;                  // 底部标签
  problems?: string[];          // "如果没有"问题列表
  conclusion?: string;          // ✓ 结论
  detail?: string;              // 展开后详细说明
  boundary?: string;            // 展开后边界说明
  expanded?: boolean;           // 是否展开
  onToggle?: () => void;        // 展开/收起回调
  // 颜色系统
  cardBg: string;
  borderColor: string;
  borderTop: string;
  iconBg: string;
  iconColor: string;
  tagBg: string;
  numColor: string;
  titleColor: string;
  descColor: string;
  checkColor?: string;
}
```

---

## 3. CompactCard（紧凑卡片 / 小型信息卡片）

**用途：** 网格中的小型信息展示卡片，如"七个核心问题"。

### 视觉规范

| 属性 | 值 |
|------|------|
| 圆角 | `rounded-xl` (12px) |
| 背景 | 渐变：`from-blue-50/80 via-white to-slate-50/50` |
| 边框 | `border border-blue-200/60` |
| 内边距 | `p-5` |
| 布局 | 居中 `flex-col items-center text-center` |
| 顶部线 | 2px 渐变 `from-transparent via-primary/30 to-transparent` |

### 内部结构

| 元素 | 规范 |
|------|------|
| 编号徽章 | 24x24 `rounded-full` 渐变背景 白色文字 `text-[10px] font-bold` 绝对定位右上角 |
| 图标容器 | 40x40 `rounded-xl bg-primary/8` |
| 主文字 | `text-xs font-bold text-foreground` |
| 副文字 | `text-[10px] text-muted-foreground/70 font-medium` |

### Props

```typescript
interface CompactCardProps {
  icon: React.ComponentType<{ className?: string }>;
  num: number;                  // 编号（数字）
  text: string;                 // 主文字
  sub: string;                  // 副文字
}
```

---

## 颜色主题预设

系统支持以下颜色主题，每个主题包含完整的色彩映射：

| 主题名 | 基色 | 适用场景 |
|--------|------|----------|
| sky | 天蓝 | 表层、分工 |
| blue | 蓝色 | 中层、协同、主色调 |
| amber | 琥珀 | 决策、警告 |
| teal | 青绿 | 复制、能力 |
| orange | 橙色 | 挑战、紧急 |
| violet | 紫色 | 贯穿层、系统化 |
| indigo | 靛蓝 | 深层、文化 |

每个主题生成以下 class 映射：

```typescript
interface ThemeColors {
  cardBg: string;       // bg-{color}-50/95
  borderColor: string;  // border-{color}-200
  borderTop: string;    // border-t-{color}-400
  iconBg: string;       // bg-white shadow-sm
  iconColor: string;    // text-{color}-500
  tagBg: string;        // bg-{color}-100 text-{color}-700
  numColor: string;     // text-{color}-400
  titleColor: string;   // text-{color}-900
  descColor: string;    // text-{color}-800/75
  checkColor: string;   // text-{color}-600
}
```

---

## 使用示例

```tsx
// 大卡片容器
<ContentSection
  icon={<Layers className="w-6 h-6 text-white" />}
  iconGradient="from-primary via-blue-500 to-sky-500"
  label="FUNDAMENTAL FUNCTIONS"
  title={<>组织最底层的<span className="gradient-text">四个基本作用</span></>}
  subtitle="这四个知识点，是整个组织理论的最小公约数"
  accentLine="from-sky-400 via-blue-500 to-teal-400"
>
  {/* 内部放置 ContentCard 网格 */}
  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
    <ContentCard {...cardProps} />
  </div>
</ContentSection>

// 紧凑卡片网格
<div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
  <CompactCard icon={UserCheck} num={1} text="谁做什么" sub="明确分工" />
</div>
```
