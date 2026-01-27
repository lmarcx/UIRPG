export type ShopCategory = "weapons" | "armors" | "utils" | "structures";

export type CatalogItem = {
  name: string;
  value: number;
  category: ShopCategory;
};

export const itemCatalog: Record<string, CatalogItem> = {
  "item-herb": { name: "Healing Herb", value: 4, category: "utils" }
};
