/*
 * Design: Six Core Modules — 全部展开，美化风格，突出重点
 * 参考上方卡片设计语言：渐变顶条、圆角标签、彩色子卡片、bold标题
 * 每个模块一个全宽卡片，内部子项三列紧凑排列
 */
import { LayoutGrid, Building2, Cog, Route, Heart, Users, Zap, AlertTriangle, XCircle, Link2, Target, CheckCircle2, Lightbulb } from "lucide-react";
import SectionHeader from "../SectionHeader";
import { useScrollReveal } from "@/hooks/useScrollReveal";

/* ═══════════════════════════════════════════════════════════
   DATA
   ═══════════════════════════════════════════════════════════ */

interface SubItem { title: string; desc: string }
interface RichItem {
  title: string;
  titleHighlight?: boolean;
  desc?: string;
  highlights?: string[]; // keywords to bold in desc
}
interface FeatureGroup {
  name: string;
  color: string; // tailwind color key: blue, emerald, amber, violet, rose
  points: RichItem[];
  conclusion?: string;
}
interface SubSection {
  label: string;
  icon: "info" | "feature" | "solve" | "warn" | "mistake" | "link" | "action";
  items: SubItem[];
  richItems?: RichItem[];
  groups?: FeatureGroup[]; // grouped rich items with category headers
  summary?: string;
  summaryRich?: {
    contrast: string;
    points: string[];
    conclusionHighlight: string;
  };
  summaryWarn?: string; // red warning summary
}
interface ModuleData {
  icon: typeof Building2;
  num: string;
  title: string;
  oneLiner: string;
  layer: string;
  layerBadge: string;
  gradientFrom: string;
  gradientTo: string;
  accentBg: string;
  accentBorder: string;
  accentText: string;
  lightBg: string;
  subs: SubSection[];
}

/* ── Sub-section icon color mapping ── */
const subIconColors: Record<string, { icon: typeof Lightbulb; bg: string; text: string; border: string; dotBg: string; itemBg: string; itemBorder: string; titleText: string; descText: string }> = {
  info:    { icon: Lightbulb,     bg: "bg-blue-50",    text: "text-blue-700",    border: "border-blue-200",    dotBg: "bg-blue-400",    itemBg: "bg-blue-50/40",    itemBorder: "border-blue-100",    titleText: "text-blue-800",    descText: "text-blue-700/70" },
  feature: { icon: CheckCircle2,  bg: "bg-sky-50",     text: "text-sky-700",     border: "border-sky-200",     dotBg: "bg-sky-400",     itemBg: "bg-sky-50/40",     itemBorder: "border-sky-100",     titleText: "text-sky-800",     descText: "text-sky-700/70" },
  solve:   { icon: Target,        bg: "bg-teal-50",    text: "text-teal-700",    border: "border-teal-200",    dotBg: "bg-teal-400",    itemBg: "bg-teal-50/40",    itemBorder: "border-teal-100",    titleText: "text-teal-800",    descText: "text-teal-700/70" },
  warn:    { icon: AlertTriangle, bg: "bg-red-50",     text: "text-red-700",     border: "border-red-200",     dotBg: "bg-red-400",     itemBg: "bg-red-50/40",     itemBorder: "border-red-100",     titleText: "text-red-800",     descText: "text-red-700/70" },
  mistake: { icon: XCircle,       bg: "bg-amber-50",   text: "text-amber-700",   border: "border-amber-200",   dotBg: "bg-amber-400",   itemBg: "bg-amber-50/40",   itemBorder: "border-amber-100",   titleText: "text-amber-800",   descText: "text-amber-700/70" },
  link:    { icon: Link2,         bg: "bg-violet-50",  text: "text-violet-700",  border: "border-violet-200",  dotBg: "bg-violet-400",  itemBg: "bg-violet-50/40",  itemBorder: "border-violet-100",  titleText: "text-violet-800",  descText: "text-violet-700/70" },
  action:  { icon: CheckCircle2,  bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-200", dotBg: "bg-emerald-400", itemBg: "bg-emerald-50/40", itemBorder: "border-emerald-100", titleText: "text-emerald-800", descText: "text-emerald-700/70" },
};

const modules: ModuleData[] = [
  /* ── 一、组织结构 ── */
  {
    icon: Building2, num: "一", title: "组织结构", oneLiner: "组织结构是骨架 — 对分工、层级、汇报关系和职责归属的静态安排",
    layer: "表层", layerBadge: "text-sky-600 bg-sky-50 border-sky-200",
    gradientFrom: "from-sky-400", gradientTo: "to-blue-500",
    accentBg: "bg-sky-50", accentBorder: "border-sky-200", accentText: "text-sky-700", lightBg: "bg-sky-50/30",
    subs: [
      { label: "组织结构是什么", icon: "info", items: [
        { title: "定义", desc: "组织对分工、层级、汇报关系和职责归属的静态安排。" },
        { title: "本质", desc: "不是组织的全部，但它是组织的骨架，是所有运行动作的承载基础。" },
      ], summaryRich: {
        contrast: "它不是回答\"事情怎么推进\"的，而是先回答：",
        points: ["有哪些组织单元", "谁归谁管", "职责放哪个部门/岗位", "哪些事由哪个单元承接", "按职能/事业部/矩阵/平台化划分"],
        conclusionHighlight: "人和职责怎么摆、组织基本盘怎么搭"
      } },
      { label: "核心特征", icon: "feature", richItems: [
        { title: "静态设计", titleHighlight: true, desc: "结构首先是一个相对稳定的安排，不是每天变化的动作系统。", highlights: ["相对稳定"] },
        { title: "分工导向", titleHighlight: true, desc: "结构的第一价値，是把复杂目标拆给不同组织单元承接。", highlights: ["第一价値", "复杂目标"] },
        { title: "层级化", titleHighlight: true, desc: "结构天然会形成汇报关系、管理层级和管理跨度。", highlights: ["汇报关系", "管理层级", "管理跨度"] },
        { title: "边界化", titleHighlight: true, desc: "结构会规定职责大致归属，明确谁负责哪类事情。", highlights: ["职责归属"] },
        { title: "承载性", titleHighlight: true, desc: "没有结构，机制、流程、资源、人才都没有明确落点。", highlights: ["机制", "流程", "资源", "人才"] },
      ], items: [] },
      { label: "如果不足会怎样", icon: "warn", richItems: [
        { title: "职责重叠", titleHighlight: true, desc: "很多事情两三个部门都在碰，但没人真正主责。", highlights: ["两三个部门", "没人主责"] },
        { title: "职责真空", titleHighlight: true, desc: "事情掉在组织缝隙里，谁都说「不完全归我」。", highlights: ["组织缝隙"] },
        { title: "多头管理", titleHighlight: true, desc: "一个岗位同时听多个领导，优先级混乱。", highlights: ["多个领导", "优先级混乱"] },
        { title: "层级过多", titleHighlight: true, desc: "决策链长、信息失真、反应迟缓。", highlights: ["决策链长", "信息失真", "反应迟缓"] },
        { title: "层级过少", titleHighlight: true, desc: "管理跨度过大，干部顾不过来。", highlights: ["管理跨度过大"] },
        { title: "前后端脱节", titleHighlight: true, desc: "前端承诺客户，后端承接不住。", highlights: ["承诺客户", "承接不住"] },
        { title: "形态与阶段不匹配", titleHighlight: true, desc: "导致要么过度复杂、要么过度粗放。", highlights: ["过度复杂", "过度粗放"] },
      ], items: [], summaryWarn: "看起来组织很完整，实际上关键事情承接不住，或者承接得很混乱。" },
      { label: "管理者真正要抓什么", icon: "action", richItems: [
        { title: "当前战略最需要哪种组织承接方式", titleHighlight: true },
        { title: "关键事项有没有明确承接单元和唯一责任主体", titleHighlight: true, highlights: ["唯一责任主体"] },
        { title: "部门与岗位边界是否清晰", titleHighlight: true, desc: "是否存在重叠或真空。", highlights: ["重叠", "真空"] },
        { title: "汇报关系和管理层级是否顺畅", titleHighlight: true, desc: "是否支持效率。" },
        { title: "结构是否真正服务业务", titleHighlight: true, desc: "而不是只服务管理便利。", highlights: ["服务业务"] },
      ], items: [] },
    ],
  },

  /* ── 二、组织机制 ── */
  {
    icon: Cog, num: "二", title: "组织机制", oneLiner: "组织机制是规则 — 让组织持续、有序、低内耗运转的一整套规则系统",
    layer: "中层", layerBadge: "text-blue-600 bg-blue-50 border-blue-200",
    gradientFrom: "from-blue-400", gradientTo: "to-indigo-500",
    accentBg: "bg-blue-50", accentBorder: "border-blue-200", accentText: "text-blue-700", lightBg: "bg-blue-50/30",
    subs: [
      { label: "组织机制包含哪些内容", icon: "info", items: [
        { title: "认知纠偏", desc: "很多人一提机制，只想到流程。其实流程只是机制的一部分。" },
        { title: "完整体系", desc: "完整的组织机制至少包含8类：目标机制、责任机制、决策机制、协同机制、流程机制、资源配置机制、激励与约束机制、监督与复盘机制。" },
      ], summaryRich: {
        contrast: "机制不是一条制度，也不是一个流程，而是把以下要素连接起来的运行逻辑：",
        points: ["目标机制", "责任机制", "决策机制", "协同机制", "流程机制", "资源配置机制", "激励约束机制", "监督复盘机制"],
        conclusionHighlight: "组织怎么转、复杂协作怎么稳定跑起来"
      } },
      { label: "1. 目标机制", icon: "feature", richItems: [
        { title: "组织到底追什么", titleHighlight: true, desc: "长期目标如何拆成年度、季度、月度。", highlights: ["长期目标"] },
        { title: "部门目标怎么承接组织目标", titleHighlight: true, desc: "个体目标怎么承接部门目标。", highlights: ["承接"] },
        { title: "不同目标之间如何取舍和对齐", titleHighlight: true, highlights: ["取舍", "对齐"] },
      ], items: [], summaryWarn: "每个部门都很忙但方向不一致；目标很多没有主次；短期动作和长期方向打架；部门KPI完成了公司结果没出来。",
        summary: "目标机制的关键，不只是\"定目标\"，而是\"形成承接链\"和\"优先级逻辑\"。" },
      { label: "2. 责任机制", icon: "feature", richItems: [
        { title: "每件关键事项谁是第一责任人", titleHighlight: true, highlights: ["第一责任人"] },
        { title: "谁是主导，谁是协助", titleHighlight: true, highlights: ["主导", "协助"] },
        { title: "谁对结果负责，谁对支持负责", titleHighlight: true, highlights: ["结果负责", "支持负责"] },
        { title: "责任边界在哪里", titleHighlight: true, highlights: ["责任边界"] },
        { title: "如果结果不达成，谁来解释、谁来纠偏", titleHighlight: true, highlights: ["纠偏"] },
      ], items: [], summaryWarn: "组织里最常见的假象：看起来很多人都参与，实际上没有人真正owning。",
        summary: "责任机制的第一原则：关键事项必须有唯一主责。不是唯一做事的人，而是唯一对结果负责的人。" },
      { label: "3. 决策机制", icon: "feature", richItems: [
        { title: "哪些事谁能拍板", titleHighlight: true, highlights: ["拍板"] },
        { title: "哪些事要评审", titleHighlight: true, highlights: ["评审"] },
        { title: "哪些事要集体决策，哪些事应授权一线", titleHighlight: true, highlights: ["集体决策", "授权一线"] },
        { title: "决策依据是什么", titleHighlight: true },
        { title: "决策错了如何复盘，不是如何甩锅", titleHighlight: true, highlights: ["复盘", "甩锅"] },
      ], items: [], summaryWarn: "过度集中：什么都等老板，组织越来越慢，干部越来越弱。过度分散：谁都可以改，口径反复，前后不一致。",
        summary: "好的决策机制，不是\"谁权力最大谁说了算\"，而是让最合适层级的人在最合适时点做最合适的判断。" },
      { label: "4. 协同机制", icon: "feature", richItems: [
        { title: "跨部门怎么配合", titleHighlight: true, highlights: ["跨部门"] },
        { title: "接口怎么定义", titleHighlight: true, highlights: ["接口"] },
        { title: "前后环节怎么衔接", titleHighlight: true, highlights: ["衔接"] },
        { title: "信息如何同步", titleHighlight: true },
        { title: "冲突如何处理", titleHighlight: true, highlights: ["冲突"] },
        { title: "谁来拉通整体", titleHighlight: true, highlights: ["拉通"] },
      ], items: [], summaryWarn: "没有协同机制，所谓协同最后就会变成\"谁嗓门大听谁的\"。",
        summary: "真正有效的协同机制至少要有：清晰的接口人、明确的输入输出、固定的节奏和节点、升级路径、冲突仲裁规则。" },
      { label: "5. 流程机制", icon: "feature", richItems: [
        { title: "一件事情从哪里开始", titleHighlight: true },
        { title: "中间经过哪些环节", titleHighlight: true, highlights: ["环节"] },
        { title: "每个环节的标准是什么", titleHighlight: true, highlights: ["标准"] },
        { title: "什么条件进入下一步", titleHighlight: true },
        { title: "异常如何回退或升级", titleHighlight: true, highlights: ["回退", "升级"] },
        { title: "最后如何闭环", titleHighlight: true, highlights: ["闭环"] },
      ], items: [], summary: "流程不是为了让组织更官僚，而是为了让关键动作不漏、关键责任不断、关键风险可控。典型流程：客户导入、新产品开发、订单交付、客诉处理、变更管理。" },
      { label: "6. 资源配置机制", icon: "feature", richItems: [
        { title: "人往哪里配", titleHighlight: true, highlights: ["人"] },
        { title: "钱往哪里投", titleHighlight: true, highlights: ["钱"] },
        { title: "时间优先保障什么", titleHighlight: true, highlights: ["时间"] },
        { title: "哪些项目先做，哪些项目后做", titleHighlight: true },
        { title: "谁可以调动哪些资源", titleHighlight: true, highlights: ["调动"] },
      ], items: [], summaryWarn: "什么都想做结果资源平均摊；重点项目没有重点保障；关键岗位长期低配；后台资源不跟着前台重点走。",
        summary: "资源配置机制本质上体现的是组织的真实优先级。嘴上说重视什么不重要，资源往哪儿去才重要。" },
      { label: "7. 激励与约束机制", icon: "feature", richItems: [
        { title: "做成了如何被认可", titleHighlight: true, highlights: ["认可"] },
        { title: "做不好如何被纠偏", titleHighlight: true, highlights: ["纠偏"] },
        { title: "是奖动作，还是奖结果", titleHighlight: true, highlights: ["动作", "结果"] },
        { title: "是奖个人英雄，还是奖系统协同", titleHighlight: true, highlights: ["个人英雄", "系统协同"] },
        { title: "哪种行为会被提拔，哪种行为会被边缘化", titleHighlight: true, highlights: ["提拔", "边缘化"] },
      ], items: [], summaryWarn: "组织反复奖励什么，就会长出什么样的人；组织长期容忍什么，就会形成什么样的风气。",
        summary: "激励约束机制不仅影响短期行为，更影响长期文化和干部结构。" },
      { label: "8. 监督与复盘机制", icon: "feature", richItems: [
        { title: "关键指标是否被持续看见", titleHighlight: true, highlights: ["持续看见"] },
        { title: "项目偏差能否被早发现", titleHighlight: true, highlights: ["早发现"] },
        { title: "问题出现后是临时修补还是系统复盘", titleHighlight: true, highlights: ["系统复盘"] },
        { title: "同样问题会不会重复发生", titleHighlight: true, highlights: ["重复发生"] },
        { title: "成功经验能否被沉淀复制", titleHighlight: true, highlights: ["沉淀复制"] },
      ], items: [], summaryWarn: "很多组织不是没有干活，而是没有形成\"看数—看偏差—找原因—改机制\"的闭环。",
        summary: "监督和复盘的价值，不是找人麻烦，而是形成组织学习能力。" },
      { label: "一个好机制长什么样", icon: "solve", richItems: [
        { title: "明确", titleHighlight: true, desc: "大家知道规则是什么，谁负责什么，什么情况下怎么处理。", highlights: ["规则", "谁负责什么"] },
        { title: "简洁", titleHighlight: true, desc: "能用简单逻辑解决的，不用复杂结构。机制越复杂，执行成本越高。", highlights: ["简单逻辑", "执行成本"] },
        { title: "一致", titleHighlight: true, desc: "目标机制、考核机制、协同机制不能互相打架。", highlights: ["不能互相打架"] },
        { title: "可执行", titleHighlight: true, desc: "不能停留在文件里，必须能落到人、落到动作、落到节奏。", highlights: ["落到人", "落到动作", "落到节奏"] },
        { title: "可追踪", titleHighlight: true, desc: "关键事项要有状态、有数据、有节点评估，不然无法管理。", highlights: ["状态", "数据", "节点评估"] },
        { title: "可升级", titleHighlight: true, desc: "异常一定会发生，机制必须设计升级路径，而不是假设永远顺利。", highlights: ["升级路径"] },
        { title: "可纠偏", titleHighlight: true, desc: "机制不是一次定终身，要能根据运行情况修正。", highlights: ["修正"] },
        { title: "可复制", titleHighlight: true, desc: "不是只对某个人有效，而是大多数人在规则下都能运行起来。", highlights: ["大多数人"] },
      ], items: [], summary: "好的组织机制，通常同时具备这8个特征。" },
      { label: "一个坏机制长什么样", icon: "mistake", richItems: [
        { title: "名义清楚，实操模糊", titleHighlight: true, desc: "文件里写得很好，实际没人知道怎么做。", highlights: ["没人知道怎么做"] },
        { title: "多人参与，无人主责", titleHighlight: true, desc: "会议很多，签字很多，结果没人真正owning。", highlights: ["没人真正owning"] },
        { title: "只管流程，不管结果", titleHighlight: true, desc: "动作做了，表格填了，系统更新了，但结果没出来也没人真正在意。", highlights: ["结果没出来"] },
        { title: "靠人情，不靠规则", titleHighlight: true, desc: "熟的人能推进，不熟的人就卡住。", highlights: ["熟的人", "不熟的人"] },
        { title: "过度审批", titleHighlight: true, desc: "层层把关，看起来在控制风险，实际上在制造迟缓和逃责文化。", highlights: ["迟缓", "逃责文化"] },
        { title: "只会事后追责，不会事前预防", titleHighlight: true, desc: "问题出了以后才开始追问，而不是通过机制提前发现和预防。", highlights: ["事后追责", "事前预防"] },
        { title: "奖惩与目标不一致", titleHighlight: true, desc: "嘴上说协同，考核全是本位指标；嘴上说长期，激励只看短期数字。", highlights: ["本位指标", "短期数字"] },
        { title: "机制不长在业务上", titleHighlight: true, desc: "做机制的人不了解业务，结果机制成为业务负担，而不是支撑。", highlights: ["业务负担", "支撑"] },
      ], items: [], summaryWarn: "坏机制的核心问题：看起来在管理，实际上在制造混乱、迟缓和不信任。" },
      { label: "如果机制不足会怎样", icon: "warn", richItems: [
        { title: "高度依赖老板", titleHighlight: true, desc: "离开老板亲自盯，很多事就不动。", highlights: ["老板亲自盯"] },
        { title: "多人参与无人owning", titleHighlight: true, desc: "多人开会，但没人真正对结果owning。", highlights: ["没人真正owning"] },
        { title: "跨部门靠关系不靠规则", titleHighlight: true, highlights: ["靠关系"] },
        { title: "KPI都完成但整体结果不出来", titleHighlight: true, desc: "各部门KPI都完成了，但整体结果不出来。", highlights: ["整体结果不出来"] },
        { title: "决策权不清楚", titleHighlight: true, desc: "该拍板的人不拍，不该拍板的人乱拍。", highlights: ["该拍板的人不拍"] },
        { title: "资源平均分配", titleHighlight: true, desc: "重点项目没有重点保障。", highlights: ["重点保障"] },
        { title: "问题年年复发", titleHighlight: true, desc: "但机制没有真正修正。", highlights: ["没有真正修正"] },
      ], items: [], summaryWarn: "组织有形无神，表面有架构，实际上靠人治、靠盯、靠临时协调。" },
      { label: "组织机制最该设计哪些核心点", icon: "action", richItems: [
        { title: "1. 关键事项唯一主责", titleHighlight: true, desc: "跨部门事项必须有唯一owner。", highlights: ["唯一owner"] },
        { title: "2. 主导/协助边界清楚", titleHighlight: true, desc: "主导负责结果，协助负责支持，边界要明确。", highlights: ["主导负责结果", "协助负责支持"] },
        { title: "3. 目标承接链打通", titleHighlight: true, desc: "战略—年度—部门—项目—个人之间要能对上。", highlights: ["战略", "个人"] },
        { title: "4. 决策分层授权", titleHighlight: true, desc: "什么事谁拍板，不能都往上堆。", highlights: ["分层授权"] },
        { title: "5. 项目拉通机制建立", titleHighlight: true, desc: "复杂事项必须有项目制和节奏管理。", highlights: ["项目制", "节奏管理"] },
        { title: "6. 关键流程阶段化", titleHighlight: true, desc: "关键业务必须有阶段门和风险控制点。", highlights: ["阶段门", "风险控制点"] },
        { title: "7. 异常升级机制清晰", titleHighlight: true, desc: "拖延、质量、资源冲突都要有升级路径。", highlights: ["升级路径"] },
        { title: "8. 资源向重点倾斜", titleHighlight: true, desc: "真正的重点项目要拿到真实资源。", highlights: ["真实资源"] },
        { title: "9. 激励与行为导向一致", titleHighlight: true, desc: "奖惩标准要支持你想要的文化与结果。", highlights: ["文化与结果"] },
        { title: "10. 复盘进入机制优化", titleHighlight: true, desc: "复盘不是写总结，而是改规则、改接口、改方法。", highlights: ["改规则", "改接口", "改方法"] },
      ], items: [], summary: "如果一个企业现在要系统提升组织机制，建议优先抓这10个点。" },
      { label: "如何判断机制成熟不成熟", icon: "link", richItems: [
        { title: "关键事项是否都有唯一责任人", titleHighlight: true, highlights: ["唯一责任人"] },
        { title: "跨部门事项是否主要靠机制而不是靠老板", titleHighlight: true, highlights: ["靠机制", "靠老板"] },
        { title: "项目出问题时大家是否知道怎么升级", titleHighlight: true, highlights: ["怎么升级"] },
        { title: "决策是否高效，而不是反复等待", titleHighlight: true, highlights: ["高效", "反复等待"] },
        { title: "同类问题是否反复发生", titleHighlight: true, highlights: ["反复发生"] },
        { title: "新人进入后能否较快按系统开展工作", titleHighlight: true, highlights: ["新人", "按系统开展"] },
        { title: "优秀结果能否被复制，不是只靠少数能人", titleHighlight: true, highlights: ["被复制", "少数能人"] },
        { title: "老板是否越来越从“救火者”变成“机制设计者”", titleHighlight: true, highlights: ["救火者", "机制设计者"] },
      ], items: [], summaryWarn: "如果这8条大部分做不到，说明机制还不成熟。" },
      { label: "机制最深的一层：让组织自己会跑", icon: "solve", richItems: [
        { title: "减少对少数人的依赖", titleHighlight: true, desc: "不是离开谁组织就瘫。", highlights: ["不是离开谁组织就瘫"] },
        { title: "提升结果确定性", titleHighlight: true, desc: "不是靠运气，而是靠系统更大概率做成。", highlights: ["靠系统", "更大概率"] },
        { title: "让更多普通人也能在好系统里做出好结果", titleHighlight: true, desc: "不是人人都必须是高手，系统本身要能托住大多数人。", highlights: ["系统本身要能托住大多数人"] },
      ], items: [], summary: "组织机制不是管理的负担，而是组织规模化、复制化、稳定化的前提。" },
      { label: "一句话把组织机制讲透", icon: "info", items: [
        { title: "核心定义", desc: "组织机制，就是把\"谁来做、怎么做、做到什么程度、出问题怎么办、做成后如何复制\"系统化的那套运行规则。" },
        { title: "终极压缩", desc: "没有机制，组织靠人撑；有了机制，组织才开始真正像一个系统。" },
      ], summaryRich: {
        contrast: "从根上讲：",
        points: ["谁来做", "怎么做", "做到什么程度", "出问题怎么办", "做成后如何复制"],
        conclusionHighlight: "没有机制靠人撑，有了机制组织才像系统"
      } },
      { label: "管理者真正要抓什么", icon: "action", richItems: [
        { title: "哪类机制最影响当前战略成败", titleHighlight: true, highlights: ["战略成败"] },
        { title: "关键事项是否有唯一主责和清晰协同边界", titleHighlight: true, highlights: ["唯一主责", "协同边界"] },
        { title: "决策权、资源权、升级权是否配置清楚", titleHighlight: true, highlights: ["决策权", "资源权", "升级权"] },
        { title: "激励和约束是否支持你真正想要的行为", titleHighlight: true, highlights: ["真正想要的行为"] },
        { title: "复盘有没有进入机制修正", titleHighlight: true, desc: "而不只是停留在总结。", highlights: ["机制修正"] },
      ], items: [] },
    ],
  },

  /* ── 三、组织流程 ── */
  {
    icon: Route, num: "三", title: "组织流程", oneLiner: "组织流程是路径 — 一项工作从开始到结束，按顺序、节点、接口推进的路径系统",
    layer: "中层", layerBadge: "text-cyan-600 bg-cyan-50 border-cyan-200",
    gradientFrom: "from-cyan-400", gradientTo: "to-blue-500",
    accentBg: "bg-cyan-50", accentBorder: "border-cyan-200", accentText: "text-cyan-700", lightBg: "bg-cyan-50/30",
    subs: [
      { label: "组织流程是什么", icon: "info", items: [
        { title: "定义", desc: "一项工作从开始到结束，按顺序、节点、接口和输入输出推进的路径系统。" },
        { title: "本质", desc: "不是一句原则，也不是笼统要求，而是把复杂工作变成可执行路径的方法。" },
      ], summary: "它主要回答：先做什么、后做什么、经过哪些关键节点、谁在什么节点接手、哪些条件满足后进入下一步、异常如何回退/升级/闭环。包括：客户导入流程、产品开发流程、订单交付流程、客诉闭环流程、变更管理流程、审批与特采流程。解决的是：\"事情怎么流、复杂工作怎么按路径推进\"的问题。" },
      { label: "核心特征", icon: "feature", items: [
        { title: "路径导向", desc: "流程最核心的是路径，而不是概念。" },
        { title: "节点化", desc: "流程由关键节点构成，每个节点有责任与标准。" },
        { title: "接力式", desc: "流程往往是跨岗位、跨部门的接续动作。" },
        { title: "标准化", desc: "流程强调输入、输出、门槛、标准和异常处理。" },
        { title: "可追踪", desc: "流程要能看见进度、卡点、偏差与责任位置。" },
      ] },
      { label: "如果不足会怎样", icon: "warn", items: [
        { title: "工作推进无序", desc: "想到哪做到哪。" },
        { title: "关键步骤缺失", desc: "评审、验证、交接被跳过。" },
        { title: "信息断点严重", desc: "前一环节交不清，后一环节接不住。" },
        { title: "责任漂移", desc: "出了问题每个节点都说自己只负责一小段。" },
        { title: "进度不可视", desc: "问题积累到后期才爆发。" },
        { title: "流程过度复杂", desc: "业务效率被严重拖慢。" },
        { title: "业务变了流程没更新", desc: "现场大量绕流程走。" },
      ], summary: "事情不是按系统在跑，而是在靠经验、靠临时记忆、靠个人熟练度硬推。" },
      { label: "管理者真正要抓什么", icon: "action", items: [
        { title: "哪条关键流程最影响客户、交付、质量或效率", desc: "" },
        { title: "关键节点、接口和责任人是否清楚", desc: "" },
        { title: "流程是支撑业务还是阻碍业务", desc: "" },
        { title: "异常能否被及时看见并升级", desc: "" },
        { title: "流程是否已被跑顺并沉淀为组织常态", desc: "而不是个别人经验。" },
      ] },
    ],
  },

  /* ── 四、组织文化 ── */
  {
    icon: Heart, num: "四", title: "组织文化", oneLiner: "组织文化是底色 — 长期形成并被默认接受的价值取向、行为方式和判断标准",
    layer: "深层", layerBadge: "text-indigo-600 bg-indigo-50 border-indigo-200",
    gradientFrom: "from-indigo-400", gradientTo: "to-purple-500",
    accentBg: "bg-indigo-50", accentBorder: "border-indigo-200", accentText: "text-indigo-700", lightBg: "bg-indigo-50/30",
    subs: [
      { label: "组织文化是什么", icon: "info", items: [
        { title: "定义", desc: "组织长期形成并被默认接受的价值取向、行为方式、思维模式和判断标准。" },
        { title: "本质", desc: "不是写在墙上的字，而是组织在现实中真正奖励、真正容忍、真正排斥的那一套东西。" },
      ], summary: "它主要回答：这家公司真正鼓励什么、遇到问题时大家第一反应是什么、出现冲突时按什么原则处理、什么样的人更容易被认可和提拔、大家默认怎么理解责任/协同/结果/失败和复盘。包括：价值观、行为准则、干部风格、协同意识、结果意识、学习与复盘习惯、真话机制与问题反馈氛围。解决的是：\"大家默认怎么做事、为什么会这样做事\"的问题。" },
      { label: "核心特征", icon: "feature", items: [
        { title: "隐性的", desc: "很多文化不在制度里，但大家都能感受到。" },
        { title: "长期形成的", desc: "文化不是培训一次形成的，而是长期奖惩、任用、事件沉淀出来的。" },
        { title: "渗透式的", desc: "文化会渗透到目标、协同、会议、决策、用人、复盘的所有地方。" },
        { title: "放大式的", desc: "好的文化会放大机制效果，坏的文化会吞噬机制效果。" },
        { title: "底层性的", desc: "文化决定了组织在灰度地带怎么判断、怎么选择、怎么行动。" },
      ] },
      { label: "如果不足会怎样", icon: "warn", items: [
        { title: "推诿文化", desc: "大家先保护自己，再考虑共同目标。" },
        { title: "本位文化", desc: "部门利益压过整体结果。" },
        { title: "等待文化", desc: "凡事等上级推动，不主动承担。" },
        { title: "表演文化", desc: "重汇报、重姿态、轻结果。" },
        { title: "抱怨文化", desc: "负面情绪扩散，问题越来越难推进。" },
        { title: "双标文化", desc: "口号一套、现实一套，员工越来越不信组织。" },
        { title: "机制空转", desc: "看似制度健全，但执行总是变形。" },
      ], summary: "组织会失去一致的行为底色，规则越来越难真正落地。" },
      { label: "管理者真正要抓什么", icon: "action", items: [
        { title: "组织真实奖励的行为和口头倡导是否一致", desc: "" },
        { title: "干部在日常管理中到底示范了什么", desc: "" },
        { title: "面对问题和错误时组织是鼓励复盘还是鼓励自保", desc: "" },
        { title: "跨部门冲突是围绕目标解决还是围绕边界切割", desc: "" },
        { title: "什么样的人被提拔，什么样的人被边缘化", desc: "" },
      ] },
    ],
  },

  /* ── 五、人才与干部 ── */
  {
    icon: Users, num: "五", title: "人才与干部", oneLiner: "人才与干部是承接者 — 组织设计得再好，最后都要通过人来占位、执行、推动",
    layer: "贯穿层", layerBadge: "text-violet-600 bg-violet-50 border-violet-200",
    gradientFrom: "from-violet-400", gradientTo: "to-purple-500",
    accentBg: "bg-violet-50", accentBorder: "border-violet-200", accentText: "text-violet-700", lightBg: "bg-violet-50/30",
    subs: [
      { label: "人才与干部是什么", icon: "info", items: [
        { title: "定义", desc: "组织结构、机制、流程、文化真正落到现实中的承接主体。" },
        { title: "本质", desc: "组织设计得再好，最后都要通过人来占位、执行、推动、放大、沉淀。" },
      ], summary: "它主要回答：谁来承接组织角色、谁来执行规则与流程、谁来真正对结果负责、谁来把文化放大或带偏、谁来把经验变成组织资产。包括：人岗匹配、干部角色与责任、人才梯队、责任者意识、成长路径、用人标准、提拔与淘汰、接班与复制。解决的是：\"谁来承接组织、谁来把系统真正跑出来\"的问题。" },
      { label: "核心特征", icon: "feature", items: [
        { title: "承接性", desc: "所有组织设计最终都要落到具体人身上。" },
        { title: "差异性", desc: "同样一套结构机制，不同人承接，结果差异巨大。" },
        { title: "放大性", desc: "关键干部会显著放大组织效果或组织问题。" },
        { title: "成长性", desc: "人才不是固定资源，而是会成长、会停滞、会流失的。" },
        { title: "决定上限", desc: "关键人才和干部质量，会决定组织能力上限。" },
      ] },
      { label: "什么样的人才算真正能承接组织", icon: "solve", richItems: [
        { title: "① 结果意识", titleHighlight: true, desc: "不是只看“我做没做动作”，而是看结果有没有出来、偏差在哪里、该怎么追回来、最终客户/项目/组织是不是得到了结果。", highlights: ["结果有没有出来", "偏差在哪里", "怎么追回来"] },
        { title: "② 责任意识", titleHighlight: true, desc: "问题到我这里不能停；我不一定亲自做完，但要确保有人做完；不管跨多少部门，结果最终要闭环；不能因为边界复杂就把问题放掉。", highlights: ["问题不能停", "结果要闭环", "不能放掉"] },
        { title: "③ 协同能力", titleHighlight: true, desc: "理解其他部门逻辑、识别接口风险、主动补位、拉动他人、在冲突中维持整体目标。因为组织中的关键结果，几乎都不是单部门独立完成的。", highlights: ["接口风险", "主动补位", "拉动他人", "整体目标"] },
        { title: "④ 判断能力", titleHighlight: true, desc: "什么事情要升级、什么可以授权、什么时候该坚持规则、什么时候要灵活处理、什么是局部最优什么是整体最优。没有判断力，规则会变成僵化。", highlights: ["升级", "授权", "坚持规则", "灵活处理", "局部最优", "整体最优"] },
        { title: "⑤ 持续推动能力", titleHighlight: true, desc: "普通执行者把手里的任务做完。承接者会持续盯住：节点、风险、偏差、资源、人、节奏，直到结果真正落地。", highlights: ["节点", "风险", "偏差", "资源", "结果真正落地"] },
      ], items: [], summary: "不是“我把我那段做完了”，而是“这件事最后有没有真正做成”。结果意识，是承接组织最底层的要求。" },
      { label: "如果不足会怎样", icon: "warn", items: [
        { title: "岗位设了但人承接不住", desc: "" },
        { title: "干部忙于协调和汇报", desc: "却不真正owning结果。" },
        { title: "人岗错配", desc: "合适的人放错位置，不合适的人占关键岗。" },
        { title: "好机制落到弱干部手里", desc: "被执行变形。" },
        { title: "人才梯队断层", desc: "组织只能靠老将硬扛。" },
        { title: "干部风格带偏文化", desc: "导致系统性跑偏。" },
        { title: "好人被消耗", desc: "能扛事的人越来越不愿意扛。" },
      ], summary: "组织不是没有设计，而是设计落不到现实，或者落地后严重变形。" },
      { label: "管理者真正要抓什么", icon: "action", items: [
        { title: "关键岗位是否由真正合适的人承接", desc: "" },
        { title: "干部有没有完整责任", desc: "而不是只做协调和汇报。" },
        { title: "人才梯队是否连续", desc: "未来是否有人接得上。" },
        { title: "用人标准是否与文化和战略一致", desc: "" },
        { title: "关键经验有没有通过人才培养变成组织资产", desc: "" },
      ] },
    ],
  },

  /* ── 六、组织能力 ── */
  {
    icon: Zap, num: "六", title: "组织能力", oneLiner: "组织能力是最终沉淀 — 反复把事情做成的能力",
    layer: "沉淀层", layerBadge: "text-teal-600 bg-teal-50 border-teal-200",
    gradientFrom: "from-teal-400", gradientTo: "to-emerald-500",
    accentBg: "bg-teal-50", accentBorder: "border-teal-200", accentText: "text-teal-700", lightBg: "bg-teal-50/30",
    subs: [
      { label: "组织能力是什么", icon: "info", richItems: [
        { title: "定义", titleHighlight: true, desc: "组织反复把事情做成的能力。不是一张图，也不是一套制度，而是结构、机制、人才、流程、经验沉淀之后，真正长出来的结果。", highlights: ["反复把事情做成", "真正长出来的结果"] },
        { title: "不是“有没有做成过”，而是“能不能反复做成”", titleHighlight: true, highlights: ["反复做成"] },
        { title: "不是“靠谁偶尔扛成”，而是“离开个别人也大概率能做成”", titleHighlight: true, highlights: ["离开个别人", "大概率能做成"] },
        { title: "它主要回答", titleHighlight: true, desc: "这家公司最擅长什么、哪些事情能稳定做好、离开个别强人能不能照样做成、面对复杂任务能不能持续复制。", highlights: ["最擅长什么", "稳定做好", "持续复制"] },
        { title: "典型举例", titleHighlight: true, desc: "品牌客户导入能力、大客户项目管理能力、研发到量产转化能力、快速打样与交付能力、品质问题闭环能力、多基地协同制造能力。", highlights: ["品牌客户导入", "研发到量产转化", "品质问题闭环"] },
      ], items: [], summaryRich: {
        contrast: "解决的核心问题：",
        points: ["能不能反复做成", "离开个别人也能做成"],
        conclusionHighlight: "能反复做成、离开谁都能做成 —— 这才是组织能力"
      } },
      { label: "为什么组织能力这么重要", icon: "solve", richItems: [
        { title: "拉开差距的关键", titleHighlight: true, desc: "企业发展到一定阶段，真正拉开差距的不是战略、不是资源、甚至不完全是人才，而是有没有把资源、人才、规则、经验变成稳定产出结果的组织能力。", highlights: ["稳定产出结果", "组织能力"] },
        { title: "决定胜负的不是“你想做什么”", titleHighlight: true, desc: "而是“你能不能持续做成什么”。", highlights: ["持续做成什么"] },
      ], items: [], summaryWarn: "机会来了接不住、项目来了推不动、客户导入总是慢、质量问题总反复、一扩张就失控、一离开几个老员工系统就塌 —— 这些表面问题最终都指向：组织能力不足。",
        summary: "组织能力是把战略变成结果的中间桥梁。没有组织能力，战略只能停留在纸面上。" },
      { label: "组织能力 vs 个人能力", icon: "link", richItems: [
        { title: "个人能力", titleHighlight: true, desc: "某个人在专业、判断、执行、沟通、管理等方面的能力。比如某个销售很能拿单、某个工程师很懂技术、某个项目经理很会推进。", highlights: ["这个人能不能做到"] },
        { title: "组织能力", titleHighlight: true, desc: "即便不完全依赖某个具体个体，也能把某类事情持续做成。比如能否稳定导入品牌客户、能否持续把研发项目转成量产。", highlights: ["这个系统能不能稳定做到"] },
        { title: "核心区别", titleHighlight: true, desc: "个人能力强调“这个人能不能做到”；组织能力强调“这个系统能不能稳定做到”。", highlights: ["这个人", "这个系统"] },
      ], items: [], summaryRich: {
        contrast: "再说得更直白一点：",
        points: ["一个高手能把一件事做成，不叫组织能力", "一群普通水平的人在好系统里也能反复做成，才叫组织能力"],
        conclusionHighlight: "组织能力 = 系统能力，不是个人英雄主义"
      } },
      { label: "组织能力的核心特征", icon: "feature", items: [], groups: [
        { name: "① 结果导向", color: "blue", points: [
          { title: "不是看配置，而是看结果", titleHighlight: true, desc: "不是看你有没有部门、有没有流程、有没有制度，而是看结果能不能稳定出来。", highlights: ["结果能不能稳定出来"] },
          { title: "有项目部 ≠ 有项目管理能力", titleHighlight: true, highlights: ["≠"] },
          { title: "有研发流程 ≠ 有研发转量产能力", titleHighlight: true, highlights: ["≠"] },
          { title: "有品质部门 ≠ 有质量闭环能力", titleHighlight: true, highlights: ["≠"] },
          { title: "有供应链组织 ≠ 有快速交付能力", titleHighlight: true, highlights: ["≠"] },
        ], conclusion: "能力不是“有没有配置”，而是“有没有结果”" },
        { name: "② 动态积累", color: "emerald", points: [
          { title: "组织能力像肌肉", titleHighlight: true, desc: "不是你知道怎么练就长出来了，而是反复训练、反复修正、反复增强，最后才形成稳定力量。", highlights: ["反复训练", "反复修正", "稳定力量"] },
          { title: "它是做出来的", titleHighlight: true, desc: "做出来、练出来、复盘出来、纠偏出来、沉淀出来。", highlights: ["做出来", "练出来", "复盘出来", "纠偏出来", "沉淀出来"] },
        ], conclusion: "一个从未在复杂场景中反复验证过的组织，不可能真正拥有强能力" },
        { name: "③ 复制性", color: "amber", points: [
          { title: "判断组织能力最重要的标准", titleHighlight: true, desc: "能在不同人、不同项目、不同客户、不同周期下反复做成。", highlights: ["不同人", "不同项目", "不同客户", "反复做成"] },
          { title: "一个品牌客户成功导入 ≠ 品牌客户导入能力", titleHighlight: true, highlights: ["≠"] },
          { title: "一个重点项目成功交付 ≠ 大客户项目管理能力", titleHighlight: true, highlights: ["≠"] },
          { title: "一次质量问题快速处理 ≠ 品质闭环能力", titleHighlight: true, highlights: ["≠"] },
        ], conclusion: "把成功从偶然事件变成可重复事件，多次做成才算能力" },
        { name: "④ 系统协同", color: "violet", points: [
          { title: "组织能力从来不是单一模块生成的", titleHighlight: true, desc: "它总是由多个要素共同作用形成的。", highlights: ["多个要素共同作用"] },
          { title: "以“大客户项目管理能力”为例", titleHighlight: true, desc: "背后至少涉及：前端客户理解、项目owner推动、研发响应、供应链配合、制造与品质承接、升级与决策机制、节奏管理与复盘。", highlights: ["客户理解", "项目owner", "研发响应", "供应链配合", "升级与决策", "节奏管理"] },
        ], conclusion: "组织能力不是点状的，是面状的；是系统协同后共同表现出来的" },
        { name: "⑤ 反脆弱", color: "rose", points: [
          { title: "真正强的能力不是只在顺风时表现好", titleHighlight: true, desc: "而是在复杂、变化、压力之下仍然能保持稳定性。", highlights: ["复杂", "变化", "压力", "稳定性"] },
          { title: "典型压力场景", titleHighlight: true, desc: "客户改需求、原材料波动、项目延期、跨部门冲突、关键人员离岗、交付时间被压缩。", highlights: ["客户改需求", "项目延期", "关键人员离岗", "交付压缩"] },
        ], conclusion: "能力不是在“简单场景”里看，而是在“复杂场景”里看" },
      ] },
      { label: "组织能力通常表现在哪些方面", icon: "info", items: [], groups: [
        { name: "① 市场与客户类能力", color: "blue", points: [
          { title: "品牌客户导入能力", titleHighlight: true },
          { title: "重点客户经营能力", titleHighlight: true },
          { title: "市场洞察与客户选择能力", titleHighlight: true },
          { title: "客户需求转内部项目的能力", titleHighlight: true },
        ], conclusion: "决定你能不能把市场机会真正转成客户成果" },
        { name: "② 项目与协同类能力", color: "emerald", points: [
          { title: "大客户项目管理能力", titleHighlight: true },
          { title: "跨部门协同推进能力", titleHighlight: true },
          { title: "多基地拉通能力", titleHighlight: true },
          { title: "问题升级与节奏管理能力", titleHighlight: true },
        ], conclusion: "决定复杂事项能不能被系统推进，而不是停留在'有人协调'" },
        { name: "③ 研发与产品类能力", color: "amber", points: [
          { title: "新产品开发能力", titleHighlight: true },
          { title: "研发到量产转化能力", titleHighlight: true },
          { title: "技术平台化能力", titleHighlight: true },
          { title: "工艺快速验证能力", titleHighlight: true },
        ], conclusion: "决定技术不是只停留在实验室，而是能转成稳定产品" },
        { name: "④ 交付与制造类能力", color: "violet", points: [
          { title: "快速打样能力", titleHighlight: true },
          { title: "稳定量产能力", titleHighlight: true },
          { title: "交付保障能力", titleHighlight: true },
          { title: "多基地协同制造能力", titleHighlight: true },
          { title: "柔性生产与切换能力", titleHighlight: true },
        ], conclusion: "决定你是否能把承诺变成交付" },
        { name: "⑤ 质量与闭环类能力", color: "rose", points: [
          { title: "品质问题闭环能力", titleHighlight: true },
          { title: "客诉转系统改善能力", titleHighlight: true },
          { title: "根因分析与预防能力", titleHighlight: true },
          { title: "全链路质量协同能力", titleHighlight: true },
        ], conclusion: "决定你是'会处理问题'，还是'会消灭问题'" },
        { name: "⑥ 组织与管理类能力", color: "blue", points: [
          { title: "目标分解与执行能力", titleHighlight: true },
          { title: "干部带队能力", titleHighlight: true },
          { title: "人才复制能力", titleHighlight: true },
          { title: "流程优化与机制升级能力", titleHighlight: true },
        ], conclusion: "决定你不是只有业务结果，还有持续成长能力" },
      ] },
      { label: "组织能力是怎么形成的", icon: "solve", richItems: [
        { title: "① 先有结构承接", titleHighlight: true, desc: "明确谁是客户owner、谁是项目owner、哪些部门参与、前后端怎么组织起来。没有承接结构，能力连生长空间都没有。", highlights: ["客户owner", "项目owner", "承接结构"] },
        { title: "② 再有机制驱动", titleHighlight: true, desc: "目标怎么定、责任怎么压、节点怎么管、异常怎么升、资源怎么配、结果怎么评价。没有机制，能力就停留在'偶发性成功'。", highlights: ["机制驱动", "偶发性成功"] },
        { title: "③ 再通过流程固化路径", titleHighlight: true, desc: "把关键动作固化成路径：客户导入经过哪些阶段、研发转量产需要哪些评审、客诉如何回收到研发。", highlights: ["固化路径", "关键动作"] },
        { title: "④ 再由人才与干部承接", titleHighlight: true, desc: "能力的形成一定伴随试错、判断、推动、复盘、升级，这些都需要人来完成。", highlights: ["试错", "判断", "推动", "复盘", "升级"] },
        { title: "⑤ 最后在文化中稳定下来", titleHighlight: true, desc: "鼓励主动补位、真实反馈、快速纠偏、复盘改进、对结果负责的文化，能力会越跑越强。", highlights: ["主动补位", "真实反馈", "对结果负责"] },
        { title: "⑥ 经过多轮复盘形成沉淀", titleHighlight: true, desc: "做一次→暴露问题→复盘→修结构→修机制→修流程→换人或育人→再做一次→再优化→再复制。", highlights: ["复盘", "修结构", "修机制", "再复制"] },
      ], items: [], summaryRich: {
        contrast: "组织能力公式：",
        points: ["结构 × 机制 × 流程 × 文化 × 人才"],
        conclusionHighlight: "在长期实践中的联动沉淀，能力不是设计出来的，是'设计+运行+修正+再运行'中长出来的"
      } },
      { label: "如果能力不足会怎样", icon: "warn", items: [], groups: [
        { name: "① 机会来了接不住", color: "rose", points: [
          { title: "响应慢", titleHighlight: true },
          { title: "项目推进慢", titleHighlight: true },
          { title: "资源调不动", titleHighlight: true },
          { title: "交付不稳定", titleHighlight: true },
          { title: "质量风险高", titleHighlight: true },
        ], conclusion: "不是机会少，而是能力弱" },
        { name: "② 靠几个老员工硬扛", color: "amber", points: [
          { title: "谁有经验事情就堆给谁", titleHighlight: true },
          { title: "那几个人长期超负荷", titleHighlight: true },
          { title: "他们一请假系统就慢", titleHighlight: true },
          { title: "他们一离职组织就断层", titleHighlight: true },
        ], conclusion: "结果不是组织能力，而是个人能力代偿" },
        { name: "③ 换一个项目就从零开始", color: "violet", points: [
          { title: "没有可复用经验", titleHighlight: true },
          { title: "没有成熟节奏", titleHighlight: true },
          { title: "没有固定打法", titleHighlight: true },
          { title: "没有标准升级路径", titleHighlight: true },
        ], conclusion: "事情没有沉淀成组织能力" },
        { name: "④ 客户导入总是拖", color: "blue", points: [
          { title: "前端和后端对不齐", titleHighlight: true },
          { title: "项目owner不够强", titleHighlight: true },
          { title: "节点不清", titleHighlight: true },
          { title: "异常没人升级", titleHighlight: true },
          { title: "决策迟缓", titleHighlight: true },
        ], conclusion: "不是单点问题，而是客户导入能力不足" },
        { name: "⑤ 问题反复发生", color: "rose", points: [
          { title: "质量问题老重复", titleHighlight: true },
          { title: "交付问题老重演", titleHighlight: true },
          { title: "项目延期老发生", titleHighlight: true },
          { title: "客户同样的抱怨不断出现", titleHighlight: true },
        ], conclusion: "总是'会解决问题'却总是'解决同类问题'，说明没有形成闭环能力" },
        { name: "⑥ 做成一单靠运气", color: "amber", points: [
          { title: "老板盯", titleHighlight: true },
          { title: "全员冲刺", titleHighlight: true },
          { title: "某几个高手兜底", titleHighlight: true },
          { title: "客户容忍度高", titleHighlight: true },
          { title: "资源临时倾斜", titleHighlight: true },
        ], conclusion: "第二单第三单一来系统就乱了，做成过不代表有能力" },
      ] },
      { label: "怎么判断某项组织能力有没有形成", icon: "link", richItems: [
        { title: "① 结果是否稳定", titleHighlight: true, desc: "不是偶尔成功，而是大多数情况下都能做成。", highlights: ["大多数情况", "都能做成"] },
        { title: "② 是否可复制", titleHighlight: true, desc: "不是只在一个客户、一个项目、一个团队里成立，而是可迁移、可复制。", highlights: ["可迁移", "可复制"] },
        { title: "③ 是否不依赖个别人", titleHighlight: true, desc: "关键人很重要，但不能完全靠他一个人顶住。", highlights: ["不能完全靠他一个人"] },
        { title: "④ 是否能应对复杂场景", titleHighlight: true, desc: "一旦变化、冲突、压力上来，能力是否还能保持。", highlights: ["变化", "冲突", "压力"] },
        { title: "⑤ 是否沉淀为组织资产", titleHighlight: true, desc: "有没有形成清晰打法、关键节点、责任模式、经验库、培养方式、复盘逻辑。", highlights: ["清晰打法", "经验库", "复盘逻辑"] },
      ], items: [], summary: "如果这些都逐渐形成，说明能力在长出来。" },
      { label: "管理者真正要抓什么", icon: "action", richItems: [
        { title: "① 哪项关键能力最影响当前战略", titleHighlight: true, desc: "不是同时抓十项能力，而是先看当前最关键的战略是什么、哪项能力最卡这个战略。比如想突破品牌客户就先抓品牌客户导入能力。", highlights: ["最关键的战略", "最卡"] },
        { title: "② 这项能力现在卡在哪", titleHighlight: true, desc: "不能笼统说'能力弱'，而要拆开看：是结构问题、机制问题、流程问题、文化问题还是人才问题。", highlights: ["结构", "机制", "流程", "文化", "人才"] },
        { title: "③ 是系统哪个环节有缺口", titleHighlight: true, desc: "项目管理能力差可能不是项目经理不行，而是没有升级机制；客户导入慢可能不是销售不行，而是后端承接结构有问题。", highlights: ["升级机制", "承接结构"] },
        { title: "④ 能力有没有被复制", titleHighlight: true, desc: "下次还能不能做成、换个客户还能不能做成、换个团队还能不能做成、能不能从一个点复制到更多点。", highlights: ["复制到更多点"] },
        { title: "⑤ 有没有变成组织资产", titleHighlight: true, desc: "不只是存在于某个老员工脑子里，而是逐步沉淀为共识、规则、节奏、关键动作、培养路径、复盘逻辑、可移植经验。", highlights: ["共识", "规则", "节奏", "培养路径", "可移植经验"] },
      ], items: [] },
    ],
  },
];

/* ── 整体关系数据 ── */
const overallRelation = [
  { num: "①", title: "结构", desc: "把人和职责摆出来，形成承载目标的骨架。", color: "sky" },
  { num: "②", title: "机制", desc: "让这套骨架按规则运转起来，形成协作秩序。", color: "blue" },
  { num: "③", title: "流程", desc: "把关键工作变成可执行、可交接、可追踪的路径。", color: "cyan" },
  { num: "④", title: "文化", desc: "决定这套规则系统最终以什么行为方式运行。", color: "indigo" },
  { num: "⑤", title: "人才与干部", desc: "把所有设计真正承接到现实中，并决定系统放大还是变形。", color: "violet" },
  { num: "⑥", title: "能力", desc: "前面五者长期协同后沉淀出的稳定战斗力。", color: "teal" },
];

const relationColors: Record<string, { bg: string; border: string; numText: string; titleText: string }> = {
  sky:    { bg: "bg-sky-50/60",    border: "border-sky-100",    numText: "text-sky-600",    titleText: "text-sky-800" },
  blue:   { bg: "bg-blue-50/60",   border: "border-blue-100",   numText: "text-blue-600",   titleText: "text-blue-800" },
  cyan:   { bg: "bg-cyan-50/60",   border: "border-cyan-100",   numText: "text-cyan-600",   titleText: "text-cyan-800" },
  indigo: { bg: "bg-indigo-50/60", border: "border-indigo-100", numText: "text-indigo-600", titleText: "text-indigo-800" },
  violet: { bg: "bg-violet-50/60", border: "border-violet-100", numText: "text-violet-600", titleText: "text-violet-800" },
  teal:   { bg: "bg-teal-50/60",   border: "border-teal-100",   numText: "text-teal-600",   titleText: "text-teal-800" },
};

/* ═══════════════════════════════════════════════════════════
   COMPONENT
   ═══════════════════════════════════════════════════════════ */

/* Capsule color palette for highlighted keywords */
const capsuleColors = [
  { bg: "bg-blue-100", text: "text-blue-800", border: "border-blue-200" },
  { bg: "bg-emerald-100", text: "text-emerald-800", border: "border-emerald-200" },
  { bg: "bg-amber-100", text: "text-amber-800", border: "border-amber-200" },
  { bg: "bg-violet-100", text: "text-violet-800", border: "border-violet-200" },
  { bg: "bg-rose-100", text: "text-rose-800", border: "border-rose-200" },
  { bg: "bg-cyan-100", text: "text-cyan-800", border: "border-cyan-200" },
  { bg: "bg-orange-100", text: "text-orange-800", border: "border-orange-200" },
  { bg: "bg-indigo-100", text: "text-indigo-800", border: "border-indigo-200" },
  { bg: "bg-teal-100", text: "text-teal-800", border: "border-teal-200" },
  { bg: "bg-pink-100", text: "text-pink-800", border: "border-pink-200" },
];

/* Highlight keywords in a string with colored capsules */
function HighlightText({ text, keywords, baseClass }: { text: string; keywords?: string[]; baseClass: string }) {
  if (!keywords || keywords.length === 0) return <span className={baseClass}>{text}</span>;
  const pattern = new RegExp(`(${keywords.map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'g');
  const parts = text.split(pattern);
  return (
    <span className={baseClass}>
      {parts.map((part, i) => {
        const kwIdx = keywords.indexOf(part);
        if (kwIdx !== -1) {
          const c = capsuleColors[kwIdx % capsuleColors.length];
          return <span key={i} className={`inline-flex px-1.5 py-0 rounded-full ${c.bg} ${c.text} border ${c.border} font-bold text-[0.8em] leading-relaxed mx-0.5`}>{part}</span>;
        }
        return <span key={i}>{part}</span>;
      })}
    </span>
  );
}

function SubSectionCard({ sub }: { sub: SubSection }) {
  const sc = subIconColors[sub.icon];
  const Icon = sc.icon;
  const isWarn = sub.icon === 'warn';
  return (
    <div className={`rounded-lg border ${sc.border} ${sc.bg} p-3 flex-1 flex flex-col`}>
      {/* Sub-section header */}
      <div className="flex items-center gap-2 mb-2">
        <div className={`w-5 h-5 rounded-md ${sc.bg} border ${sc.border} flex items-center justify-center shrink-0`}>
          <Icon className={`w-3 h-3 ${sc.text}`} />
        </div>
        <span className={`text-sm font-bold ${sc.titleText}`}>{sub.label}</span>
      </div>
      {/* Rich Items */}
      {sub.richItems && sub.richItems.length > 0 && (
        <div className="space-y-1.5">
          {sub.richItems.map((item, i) => (
            <div key={i} className={`flex items-start gap-2 rounded-md px-2 py-1.5 ${sc.itemBg} border ${sc.itemBorder}`}>
              <span className={`w-4 h-4 rounded-full ${sc.dotBg} text-white text-[9px] font-bold flex items-center justify-center shrink-0 mt-0.5`}>{i + 1}</span>
              <p className="text-sm leading-relaxed">
                <strong className={`${isWarn ? 'text-red-700' : sc.titleText} font-bold`}>{item.title}</strong>
                {item.desc && (
                  <HighlightText
                    text={" " + item.desc}
                    keywords={item.highlights}
                    baseClass={`text-muted-foreground`}
                  />
                )}
              </p>
            </div>
          ))}
        </div>
      )}
      {/* Grouped Items */}
      {sub.groups && sub.groups.length > 0 && (
        <div className="space-y-3">
          {sub.groups.map((group, gi) => {
            const gc: Record<string, { headerBg: string; headerText: string; headerBorder: string; dotBg: string; itemBg: string; itemBorder: string; titleText: string; conclusionBg: string; conclusionBorder: string; conclusionText: string }> = {
              blue:    { headerBg: "bg-blue-100",    headerText: "text-blue-800",    headerBorder: "border-blue-200",    dotBg: "bg-blue-400",    itemBg: "bg-blue-50/50",    itemBorder: "border-blue-100",    titleText: "text-blue-800",    conclusionBg: "bg-blue-50",    conclusionBorder: "border-blue-200",    conclusionText: "text-blue-700" },
              emerald: { headerBg: "bg-emerald-100", headerText: "text-emerald-800", headerBorder: "border-emerald-200", dotBg: "bg-emerald-400", itemBg: "bg-emerald-50/50", itemBorder: "border-emerald-100", titleText: "text-emerald-800", conclusionBg: "bg-emerald-50", conclusionBorder: "border-emerald-200", conclusionText: "text-emerald-700" },
              amber:   { headerBg: "bg-amber-100",   headerText: "text-amber-800",   headerBorder: "border-amber-200",   dotBg: "bg-amber-400",   itemBg: "bg-amber-50/50",   itemBorder: "border-amber-100",   titleText: "text-amber-800",   conclusionBg: "bg-amber-50",   conclusionBorder: "border-amber-200",   conclusionText: "text-amber-700" },
              violet:  { headerBg: "bg-violet-100",  headerText: "text-violet-800",  headerBorder: "border-violet-200",  dotBg: "bg-violet-400",  itemBg: "bg-violet-50/50",  itemBorder: "border-violet-100",  titleText: "text-violet-800",  conclusionBg: "bg-violet-50",  conclusionBorder: "border-violet-200",  conclusionText: "text-violet-700" },
              rose:    { headerBg: "bg-rose-100",    headerText: "text-rose-800",    headerBorder: "border-rose-200",    dotBg: "bg-rose-400",    itemBg: "bg-rose-50/50",    itemBorder: "border-rose-100",    titleText: "text-rose-800",    conclusionBg: "bg-rose-50",    conclusionBorder: "border-rose-200",    conclusionText: "text-rose-700" },
            };
            const c = gc[group.color] || gc.blue;
            return (
              <div key={gi} className={`rounded-lg border ${c.headerBorder} overflow-hidden`}>
                {/* Group header */}
                <div className={`px-3 py-1.5 ${c.headerBg} border-b ${c.headerBorder}`}>
                  <span className={`text-xs font-bold ${c.headerText}`}>{group.name}</span>
                </div>
                {/* Group points */}
                <div className="p-2 space-y-1.5 bg-white/60">
                  {group.points.map((item, pi) => (
                    <div key={pi} className={`flex items-start gap-2 rounded-md px-2 py-1.5 ${c.itemBg} border ${c.itemBorder}`}>
                      <span className={`w-4 h-4 rounded-full ${c.dotBg} text-white text-[9px] font-bold flex items-center justify-center shrink-0 mt-0.5`}>{pi + 1}</span>
                      <p className="text-sm leading-relaxed">
                        <strong className={`${c.titleText} font-bold`}>{item.title}</strong>
                        {item.desc && (
                          <HighlightText
                            text={" " + item.desc}
                            keywords={item.highlights}
                            baseClass="text-muted-foreground"
                          />
                        )}
                      </p>
                    </div>
                  ))}
                </div>
                {/* Group conclusion */}
                {group.conclusion && (
                  <div className={`px-3 py-2 ${c.conclusionBg} border-t ${c.conclusionBorder}`}>
                    <p className={`text-xs font-semibold ${c.conclusionText} italic`}>{group.conclusion}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
      {/* Regular Items (fallback) */}
      {(!sub.richItems || sub.richItems.length === 0) && (!sub.groups || sub.groups.length === 0) && sub.items.length > 0 && (
        <div className="space-y-1.5">
          {sub.items.map((item, i) => (
            <div key={i} className="flex items-start gap-2">
              <span className={`w-4 h-4 rounded-full ${sc.dotBg} text-white text-[9px] font-bold flex items-center justify-center shrink-0 mt-0.5`}>{i + 1}</span>
              <p className="text-sm leading-relaxed">
                <strong className={`${sc.titleText} font-semibold`}>{item.title}</strong>
                {item.desc && <span className="text-muted-foreground ml-1">{item.desc}</span>}
              </p>
            </div>
          ))}
        </div>
      )}
      {/* Summary */}
      {sub.summary && (
        <div className={`mt-2.5 pt-2 border-t ${sc.border}`}>
          <p className="text-sm text-foreground/60 leading-relaxed italic">{sub.summary}</p>
        </div>
      )}
      {/* Warn Summary */}
      {sub.summaryWarn && (
        <div className="mt-2.5 pt-2 border-t border-red-200">
          <div className="flex items-start gap-2 rounded-md px-3 py-2 bg-red-50 border border-red-200">
            <span className="text-red-500 text-xs font-bold shrink-0 mt-0.5">⚠</span>
            <p className="text-sm font-semibold text-red-700 leading-relaxed">{sub.summaryWarn}</p>
          </div>
        </div>
      )}
      {/* Rich Summary */}
      {sub.summaryRich && (
        <div className={`mt-3 pt-3 border-t ${sc.border} space-y-2`}>
          <p className="text-xs text-foreground/50 leading-relaxed">{sub.summaryRich.contrast}</p>
          <div className="flex flex-wrap gap-1.5">
            {sub.summaryRich.points.map((p, i) => (
              <span key={i} className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border ${sc.itemBg} ${sc.itemBorder} ${sc.titleText}`}>
                <span className={`w-3.5 h-3.5 rounded-full ${sc.dotBg} text-white text-[8px] font-bold flex items-center justify-center shrink-0`}>{i + 1}</span>
                {p}
              </span>
            ))}
          </div>
          <div className={`flex items-center gap-2 rounded-md px-3 py-2 ${sc.itemBg} border ${sc.itemBorder}`}>
            <span className={`text-xs font-medium ${sc.text} shrink-0`}>解决的是</span>
            <p className={`text-sm font-bold ${sc.titleText}`}>{sub.summaryRich.conclusionHighlight}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default function SixModulesSection() {
  const ref1 = useScrollReveal();
  const ref2 = useScrollReveal();
  const ref3 = useScrollReveal(0.01);

  return (
    <section id="six-modules" className="py-20 bg-background">
      <div className="container mx-auto">
        <div ref={ref1} className="scroll-reveal">
          <SectionHeader
            number="03"
            icon={<LayoutGrid className="w-5 h-5" />}
            iconBg="bg-gradient-to-br from-blue-500 to-indigo-600"
            title="六大核心模块"
            subtitle="组织的六个核心组成部分，从结构到能力，层层递进"
          />
        </div>

        {/* ── Intro line ── */}
        <div ref={ref2} className="scroll-reveal mb-6">
          <div className="bg-gradient-to-r from-slate-50 to-blue-50/50 rounded-xl border border-slate-200 p-4">
            <p className="text-sm text-foreground/80 leading-relaxed text-center">
              组织结构是<strong className="text-sky-700">骨架</strong>，组织机制是<strong className="text-blue-700">规则</strong>，组织流程是<strong className="text-cyan-700">路径</strong>，组织文化是<strong className="text-indigo-700">底色</strong>，人才与干部是<strong className="text-violet-700">承接者</strong>，组织能力是最终沉淀出来的<strong className="text-teal-700">战斗力</strong>。
            </p>
          </div>
        </div>

        {/* ── Module cards — all expanded ── */}
        <div ref={ref3} className="scroll-reveal flex flex-col gap-6">
          {modules.map((mod, modIdx) => {
            const Icon = mod.icon;
            return (
              <div key={modIdx} className="bg-white rounded-xl border border-border overflow-hidden shadow-sm">
                {/* Gradient top bar */}
                <div className={`h-1.5 bg-gradient-to-r ${mod.gradientFrom} ${mod.gradientTo}`} />

                {/* Module header */}
                <div className="p-5 lg:p-6 pb-0 lg:pb-0">
                  <div className="flex items-center gap-3 mb-1">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${mod.gradientFrom} ${mod.gradientTo} flex items-center justify-center shrink-0 shadow-sm`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-sm font-bold text-muted-foreground/40">{mod.num}</span>
                        <h3 className="text-lg font-bold text-foreground">{mod.title}</h3>
                        <span className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${mod.layerBadge}`}>{mod.layer}</span>
                      </div>
                      <p className="text-sm text-muted-foreground">{mod.oneLiner}</p>
                    </div>
                  </div>
                </div>

                {/* Sub-sections — 3-column masonry-like layout */}
                <div className="p-5 lg:p-6 pt-4 lg:pt-4">
                  {(() => {
                    // Separate "action" subs (管理者真正要抓什么) to display full-width below
                    const actionSubs = mod.subs.filter(s => s.icon === 'action');
                    const otherSubs = mod.subs.filter(s => s.icon !== 'action');
                    // Distribute non-action subs into 3 columns for balanced height
                    const cols: SubSection[][] = [[], [], []];
                    const heights = [0, 0, 0];
                    otherSubs.forEach((sub) => {
                      const itemCount = (sub.richItems?.length || 0) + sub.items.length;
                      const richBonus = sub.richItems ? sub.richItems.reduce((acc, ri) => acc + (ri.desc ? 1.5 : 0.8) + (ri.highlights?.length ? 0.3 : 0), 0) : 0;
                      const groupsBonus = sub.groups ? sub.groups.reduce((acc, g) => acc + g.points.length * 1.5 + (g.conclusion ? 1 : 0) + 2, 0) : 0;
                      const summaryBonus = (sub.summary ? 3 : 0) + (sub.summaryRich ? 5 : 0) + (sub.summaryWarn ? 2.5 : 0);
                      const weight = itemCount + richBonus + groupsBonus + summaryBonus + 1.5;
                      const minIdx = heights.indexOf(Math.min(...heights));
                      cols[minIdx].push(sub);
                      heights[minIdx] += weight;
                    });
                    return (
                      <div className="flex flex-col gap-3">
                        {/* Top: 3-column grid for info/feature/warn */}
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 items-stretch">
                          {cols.map((col, colIdx) => (
                            <div key={colIdx} className="flex flex-col gap-3">
                              {col.map((sub, subIdx) => (
                                <SubSectionCard key={subIdx} sub={sub} />
                              ))}
                            </div>
                          ))}
                        </div>
                        {/* Bottom: full-width action card (管理者真正要抓什么) */}
                        {actionSubs.map((sub, i) => (
                          <SubSectionCard key={`action-${i}`} sub={sub} />
                        ))}
                      </div>
                    );
                  })()}
                </div>
              </div>
            );
          })}

          {/* ── 七、整体关系 ── */}
          <div className="bg-white rounded-xl border border-border overflow-hidden shadow-sm">
            <div className="h-1.5 bg-gradient-to-r from-slate-400 via-blue-500 to-indigo-500" />
            <div className="p-5 lg:p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-500 to-blue-600 flex items-center justify-center shrink-0 shadow-sm">
                  <Link2 className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-foreground">六个核心组成部分的整体关系</h3>
                  <p className="text-sm text-muted-foreground">最后把六个模块串起来</p>
                </div>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-6 gap-3 mb-4">
                {overallRelation.map((r) => {
                  const rc = relationColors[r.color];
                  return (
                    <div key={r.num} className={`flex flex-col items-center text-center p-3 rounded-lg ${rc.bg} border ${rc.border}`}>
                      <span className={`text-lg font-bold ${rc.numText} mb-1`}>{r.num}</span>
                      <span className={`text-sm font-bold ${rc.titleText} mb-1`}>{r.title}</span>
                      <p className="text-xs text-muted-foreground leading-relaxed">{r.desc}</p>
                    </div>
                  );
                })}
              </div>
              <div className="p-4 rounded-lg bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200">
                <p className="text-sm text-blue-800 leading-relaxed text-center font-semibold">
                  结构把组织<strong>搭</strong>起来，机制让组织<strong>转</strong>起来，流程让事情<strong>跑</strong>起来，文化让行为<strong>定</strong>下来，人才把系统<strong>活</strong>起来，能力把结果<strong>固</strong>下来。
                </p>
              </div>
            </div>
          </div>

          {/* ── 八、通俗总结 ── */}
          <div className="bg-white rounded-xl border border-border overflow-hidden shadow-sm">
            <div className="h-1.5 bg-gradient-to-r from-amber-400 via-orange-400 to-red-400" />
            <div className="p-5 lg:p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shrink-0 shadow-sm">
                  <Target className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-lg font-bold text-foreground">最通俗的一段总结</h3>
              </div>
              <div className="bg-gradient-to-br from-amber-50/60 to-orange-50/40 border border-amber-200 rounded-lg p-5">
                <p className="text-base text-foreground/80 leading-loose">
                  一个组织先要有<strong className="text-sky-700">结构</strong>，把人和职责摆出来；再要有<strong className="text-blue-700">机制</strong>，规定组织怎么运转；还要有<strong className="text-cyan-700">流程</strong>，让事情按路径推进；同时要有<strong className="text-indigo-700">文化</strong>，决定大家默认怎么做事；再通过<strong className="text-violet-700">人才与干部</strong>把这些真正执行出来；最后这些东西长期协同，才会沉淀为<strong className="text-teal-700">组织能力</strong>。组织真正强，不是某一个部分强，而是六个部分能够彼此咬合、持续联动。
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
