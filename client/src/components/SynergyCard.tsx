/*
 * SynergyCard: 协同系统要素弹出卡片（浅色风格）
 * 共用于 SynergyDiagram 和 HeroSection 定义句关键词悬停
 */

export interface SynergyCardData {
  title?: string;
  label?: string;
  desc?: string;
  detail?: string;
  color?: string;
  role?: string;
  ifNot?: string[];
  conclusion?: string;
  tip?: string;
  icon?: string;
  index?: string;
}

export function SynergyCardContent({ d }: { d: SynergyCardData }) {
  const accentColor = d.color || '#3b82f6';
  const cardBg = '#ffffff';
  const borderColor = `${accentColor}25`;
  const textPrimary = '#0f172a';
  const textSecondary = '#475569';
  const textMuted = '#94a3b8';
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
      <div style={{ height: '3px', background: `linear-gradient(90deg, ${accentColor}, ${accentColor}80)` }} />

      <div style={{ padding: '14px 16px 14px' }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
          <div style={{
            width: '36px', height: '36px', borderRadius: '10px',
            background: iconBg, border: `1px solid ${accentColor}20`,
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
          <div style={{ width: '7px', height: '7px', borderRadius: '50%', background: accentColor, flexShrink: 0, boxShadow: `0 0 8px ${accentColor}80` }} />
        </div>

        {/* Divider */}
        <div style={{ height: '1px', background: `linear-gradient(90deg, ${accentColor}20, transparent)`, marginBottom: '10px' }} />

        {/* Detail */}
        {d.detail && (
          <p style={{ fontSize: '12px', lineHeight: '1.75', color: textSecondary, marginBottom: '9px', fontFamily: '"Noto Sans SC", sans-serif' }}>
            {d.detail}
          </p>
        )}

        {/* Role */}
        {d.role && (
          <div style={{
            background: `${accentColor}08`, borderLeft: `3px solid ${accentColor}`,
            borderRadius: '0 6px 6px 0', padding: '6px 10px', marginBottom: '9px',
            fontSize: '12px', color: textSecondary, fontFamily: '"Noto Sans SC", sans-serif',
          }}>
            <span style={{ fontWeight: 700, color: textPrimary }}>作用：</span>{d.role}
          </div>
        )}

        {/* IfNot + Conclusion */}
        {((d.ifNot && d.ifNot.length > 0) || d.conclusion) && (
          <div style={{ display: 'flex', gap: '8px', marginBottom: d.tip ? '9px' : '0', alignItems: 'flex-start' }}>
            {d.ifNot && d.ifNot.length > 0 && (
              <div style={{ flex: '0 0 auto' }}>
                <div style={{ fontSize: '10px', fontWeight: 700, color: '#ef4444', marginBottom: '4px', letterSpacing: '0.05em' }}>如果没有</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                  {d.ifNot.map((item: string) => (
                    <span key={item} style={{ fontSize: '11px', padding: '2px 8px', borderRadius: '20px', background: '#fef2f2', border: '1px solid #fecaca', color: '#dc2626', fontFamily: '"Noto Sans SC", sans-serif', whiteSpace: 'nowrap' }}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {d.ifNot && d.ifNot.length > 0 && d.conclusion && (
              <div style={{ width: '1px', background: `${accentColor}20`, alignSelf: 'stretch', flexShrink: 0, marginTop: '2px' }} />
            )}
            {d.conclusion && (
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: '10px', fontWeight: 700, color: accentColor, marginBottom: '4px', letterSpacing: '0.05em', opacity: 0.7 }}>结论</div>
                <div style={{ background: conclusionBg, border: `1px solid ${accentColor}20`, borderRadius: '7px', padding: '5px 10px', fontSize: '12px', fontWeight: 700, color: accentColor, fontFamily: '"Noto Sans SC", sans-serif', letterSpacing: '0.01em', lineHeight: '1.5' }}>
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
}
