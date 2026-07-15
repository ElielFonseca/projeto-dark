export const XP_PER_LEVEL = 100;

export interface LevelInfo {
  level: number;
  xp: number;
  xpInLevel: number;
  xpToNextLevel: number;
  progress: number;
}

export function getLevelInfo(xp: number): LevelInfo {
  const level = Math.floor(xp / XP_PER_LEVEL) + 1;
  const xpInLevel = xp % XP_PER_LEVEL;
  const xpToNextLevel = XP_PER_LEVEL - xpInLevel;
  const progress = Math.round((xpInLevel / XP_PER_LEVEL) * 100);

  return { level, xp, xpInLevel, xpToNextLevel, progress };
}

export const XP_LABELS: Record<string, string> = {
  IN_PROGRESS: 'Em Progresso',
  COMPLETED: 'Concluída',
};
