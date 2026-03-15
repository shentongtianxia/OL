import { type ReactNode } from "react";

interface SectionHeaderProps {
  number: string;
  icon: ReactNode;
  iconBg: string;
  title: string;
  subtitle: string;
}

export default function SectionHeader({ number, icon, iconBg, title, subtitle }: SectionHeaderProps) {
  return (
    <div className="flex items-start gap-4 mb-8">
      <div className={`w-11 h-11 rounded-xl ${iconBg} flex items-center justify-center shrink-0 shadow-sm`}>
        {icon}
      </div>
      <div>
        <div className="flex items-center gap-3 mb-1">
          <span className="section-number text-muted-foreground/60 tracking-widest">{number}</span>
          <h2 className="text-2xl font-bold text-foreground leading-tight">{title}</h2>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">{subtitle}</p>
      </div>
    </div>
  );
}
