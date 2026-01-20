import type { Character, Monster } from "../domain";

export type GameState = {
  player: Character;
  monsters: Monster[];
  region: string;
};

export const initialState: GameState = {
  region: "Copperwood Crossing",
  player: {
    id: "player-1",
    name: "Aerin",
    stats: {
      maxHp: 120,
      hp: 120,
      attack: 18,
      defense: 12,
      agility: 14,
      luck: 8
    },
    level: {
      current: 1,
      experience: 0,
      toNext: 100
    },
    skills: [
      {
        id: "skill-aimed-shot",
        name: "Aimed Shot",
        description: "A precise shot that favors agility.",
        cooldown: 6,
        cost: 10
      }
    ],
    inventory: {
      id: "inventory-player",
      capacity: 24,
      slots: [
        {
          itemId: "item-herb",
          quantity: 3
        }
      ]
    },
    currency: {
      gold: 4,
      silver: 12,
      copper: 90
    }
  },
  monsters: [
    {
      id: "monster-forest-spider",
      name: "Forest Spider",
      stats: {
        maxHp: 40,
        hp: 40,
        attack: 9,
        defense: 4,
        agility: 12,
        luck: 2
      },
      threat: "minion",
      rewards: {
        experience: 12,
        currency: {
          gold: 0,
          silver: 1,
          copper: 30
        }
      }
    }
  ]
};
