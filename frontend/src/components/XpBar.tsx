'use client';

import { Zap, Star } from 'lucide-react';
import { getLevelInfo } from '@/lib/xp';

interface XpBarProps {
  xp: number;
}

export default function XpBar({ xp }: XpBarProps) {
  const { level, xpInLevel, xpToNextLevel, progress } = getLevelInfo(xp);

  return (
    <div className="card-static">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-5">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-warning/10 border border-warning/30 shrink-0">
            <Zap className="w-5 h-5 text-warning" />
          </div>
          <div>
            <p className="text-xs text-muted uppercase tracking-wider font-mono mb-1">
              Nível do Operador
            </p>
            <p className="text-xl font-bold font-mono flex items-center gap-1.5">
              <Star className="w-5 h-5 text-warning fill-warning shrink-0" />
              Nível {level}
            </p>
          </div>
        </div>
        <div className="text-left sm:text-right pl-12 sm:pl-0">
          <p className="text-2xl font-bold font-mono text-primary leading-none">{xp}</p>
          <p className="text-xs text-muted mt-1">XP total</p>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex flex-col xs:flex-row xs:justify-between gap-1 text-xs text-muted font-mono">
          <span>{xpInLevel} XP neste nível</span>
          <span>{xpToNextLevel} XP para subir</span>
        </div>
        <div className="h-3 bg-background/80 rounded-full overflow-hidden border border-border">
          <div
            className="h-full rounded-full bg-gradient-to-r from-primary via-accent to-success transition-all duration-700 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="mt-5 pt-5 border-t border-border grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="p-3 rounded-lg bg-surface-hover/60 text-center">
          <p className="text-lg font-bold text-primary font-mono leading-none">+15</p>
          <p className="text-xs text-muted mt-2">XP ao marcar Em Progresso</p>
        </div>
        <div className="p-3 rounded-lg bg-surface-hover/60 text-center">
          <p className="text-lg font-bold text-success font-mono leading-none">+25</p>
          <p className="text-xs text-muted mt-2">XP ao marcar Concluída</p>
        </div>
      </div>
    </div>
  );
}
