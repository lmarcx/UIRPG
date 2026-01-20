import type { Currency } from "./currency";
import type { Inventory } from "./items";
import type { Skill } from "./skills";
import type { StatBlock } from "./stats";

export type Level = {
  current: number;
  experience: number;
  toNext: number;
};

export type Character = {
  id: string;
  name: string;
  stats: StatBlock;
  level: Level;
  skills: Skill[];
  inventory: Inventory;
  currency: Currency;
};

export type Monster = {
  id: string;
  name: string;
  stats: StatBlock;
  threat: "minion" | "elite" | "boss";
  rewards: {
    experience: number;
    currency: Currency;
    lootTableId?: string;
  };
};
