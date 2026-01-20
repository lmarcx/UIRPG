export type ItemRarity = "common" | "rare" | "epic";

export type Item = {
  id: string;
  name: string;
  description: string;
  stackable: boolean;
  rarity: ItemRarity;
};

export type InventorySlot = {
  itemId: string;
  quantity: number;
};

export type Inventory = {
  id: string;
  slots: InventorySlot[];
  capacity: number;
};
