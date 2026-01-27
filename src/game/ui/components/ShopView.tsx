import type { InventorySlot } from "../../domain";
import { itemCatalog, type ShopCategory } from "../shopData";

type ShopSection = "buy" | "sell" | "upgrade";

const ShopView = ({
  shopSection,
  buyCategory,
  upgradeCategory,
  sellCategory,
  inventoryCategories,
  inventorySlots,
  onShopSectionChange,
  onBuyCategoryChange,
  onUpgradeCategoryChange,
  onSellCategoryChange,
  onBack
}: {
  shopSection: ShopSection;
  buyCategory: ShopCategory;
  upgradeCategory: ShopCategory;
  sellCategory: ShopCategory;
  inventoryCategories: ShopCategory[];
  inventorySlots: InventorySlot[];
  onShopSectionChange: (section: ShopSection) => void;
  onBuyCategoryChange: (category: ShopCategory) => void;
  onUpgradeCategoryChange: (category: ShopCategory) => void;
  onSellCategoryChange: (category: ShopCategory) => void;
  onBack: () => void;
}) => {
  return (
    <>
      <header className="party-header">
        <h1>Shop</h1>
        <p className="muted">Browse items for sale. Pricing is placeholder.</p>
      </header>
      <div className="menu-card shop-card">
        <div className="shop-tabs">
          <button
            className={`shop-tab ${shopSection === "buy" ? "active" : ""}`}
            onClick={() => onShopSectionChange("buy")}
          >
            Buy
          </button>
          <button
            className={`shop-tab ${shopSection === "sell" ? "active" : ""}`}
            onClick={() => onShopSectionChange("sell")}
          >
            Sell
          </button>
          <button
            className={`shop-tab ${shopSection === "upgrade" ? "active" : ""}`}
            onClick={() => onShopSectionChange("upgrade")}
          >
            Upgrade
          </button>
        </div>
        {shopSection === "buy" && (
          <>
            <div className="shop-subtabs">
              <button
                className={`shop-subtab ${buyCategory === "weapons" ? "active" : ""}`}
                onClick={() => onBuyCategoryChange("weapons")}
              >
                Weapons
              </button>
              <button
                className={`shop-subtab ${buyCategory === "armors" ? "active" : ""}`}
                onClick={() => onBuyCategoryChange("armors")}
              >
                Armors
              </button>
              <button
                className={`shop-subtab ${buyCategory === "utils" ? "active" : ""}`}
                onClick={() => onBuyCategoryChange("utils")}
              >
                Utils
              </button>
              <button
                className={`shop-subtab ${buyCategory === "structures" ? "active" : ""}`}
                onClick={() => onBuyCategoryChange("structures")}
              >
                Structures
              </button>
            </div>
            <div className="inventory-head">
              <span>{buyCategory[0].toUpperCase() + buyCategory.slice(1)}</span>
              <span>Qty</span>
              <span>Value</span>
            </div>
            <div className="inventory-list">
              {Object.entries(itemCatalog)
                .filter(([, item]) => item.category === buyCategory)
                .map(([id, item]) => (
                  <div className="inventory-row" key={id}>
                    <span>{item.name}</span>
                    <span>inf</span>
                    <span>{item.value}</span>
                  </div>
                ))}
            </div>
          </>
        )}
        {shopSection === "sell" && (
          <>
            <div className="shop-subtabs">
              {inventoryCategories.map((category) => (
                <button
                  key={category}
                  className={`shop-subtab ${sellCategory === category ? "active" : ""}`}
                  onClick={() => onSellCategoryChange(category)}
                >
                  {category[0].toUpperCase() + category.slice(1)}
                </button>
              ))}
            </div>
            <div className="inventory-head">
              <span>{sellCategory[0].toUpperCase() + sellCategory.slice(1)}</span>
              <span>Qty</span>
              <span>Value</span>
            </div>
            <div className="inventory-list">
              {inventorySlots
                .filter(
                  (slot) =>
                    (itemCatalog[slot.itemId]?.category ?? "utils") === sellCategory
                )
                .map((slot) => {
                  const item = itemCatalog[slot.itemId] ?? {
                    name: slot.itemId,
                    value: 0,
                    category: "utils"
                  };

                  return (
                    <div className="inventory-row" key={slot.itemId}>
                      <span>{item.name}</span>
                      <span>{slot.quantity}</span>
                      <span>{item.value}</span>
                    </div>
                  );
                })}
            </div>
          </>
        )}
        {shopSection === "upgrade" && (
          <>
            <div className="shop-subtabs">
              <button
                className={`shop-subtab ${upgradeCategory === "weapons" ? "active" : ""}`}
                onClick={() => onUpgradeCategoryChange("weapons")}
              >
                Weapons
              </button>
              <button
                className={`shop-subtab ${upgradeCategory === "armors" ? "active" : ""}`}
                onClick={() => onUpgradeCategoryChange("armors")}
              >
                Armors
              </button>
              <button
                className={`shop-subtab ${upgradeCategory === "utils" ? "active" : ""}`}
                onClick={() => onUpgradeCategoryChange("utils")}
              >
                Utils
              </button>
              <button
                className={`shop-subtab ${
                  upgradeCategory === "structures" ? "active" : ""
                }`}
                onClick={() => onUpgradeCategoryChange("structures")}
              >
                Structures
              </button>
            </div>
            <div className="inventory-head">
              <span>{upgradeCategory[0].toUpperCase() + upgradeCategory.slice(1)}</span>
              <span>Tier</span>
              <span>Cost</span>
            </div>
            <div className="inventory-list">
              {Object.entries(itemCatalog)
                .filter(([, item]) => item.category === upgradeCategory)
                .map(([id, item]) => (
                  <div className="inventory-row" key={id}>
                    <span>{item.name}</span>
                    <span>1</span>
                    <span>{item.value}</span>
                  </div>
                ))}
            </div>
          </>
        )}
        <button className="menu-button subtle" onClick={onBack}>
          Back
        </button>
      </div>
    </>
  );
};

export default ShopView;
export type { ShopSection };
