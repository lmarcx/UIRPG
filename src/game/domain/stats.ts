export type StatBlock = {
  maxHp: number;
  hp: number;
  attack: number;
  defense: number;
  agility: number;
  luck: number;
};

export const clampHp = (stats: StatBlock) => ({
  ...stats,
  hp: Math.min(stats.hp, stats.maxHp)
});
