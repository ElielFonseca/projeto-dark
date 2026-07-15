import { ReactNode } from 'react';

interface StatCardProps {
  label: string;
  value: number | string;
  icon: ReactNode;
  color?: string;
}

export default function StatCard({ label, value, icon, color = 'text-primary' }: StatCardProps) {
  return (
    <div className="card-static flex items-center gap-4 p-5">
      <div className={`p-3 rounded-xl bg-surface-hover/80 border border-border shrink-0 ${color}`}>
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-xs text-muted uppercase tracking-wider leading-relaxed mb-1">
          {label}
        </p>
        <p className="text-2xl font-bold font-mono leading-none">{value}</p>
      </div>
    </div>
  );
}
