import { useEffect, useMemo, useState } from "react";
import { useGameDispatch, useGameState } from "../../state/GameState";
import InventoryPanel from "./InventoryPanel";
import PartyMainView from "./PartyMainView";
import PlayerPanel from "./PlayerPanel";
import ShopView, { type ShopSection } from "./ShopView";
import { itemCatalog, type ShopCategory } from "../shopData";

const PartyScreen = ({ onBack }: { onBack: () => void }) => {
  const { player } = useGameState();
  const dispatch = useGameDispatch();
  const [count, setCount] = useState(0);
  const [mainView, setMainView] = useState<"main" | "shop">("main");
  const [shopSection, setShopSection] = useState<ShopSection>("buy");
  const [buyCategory, setBuyCategory] = useState<ShopCategory>("weapons");
  const [upgradeCategory, setUpgradeCategory] = useState<ShopCategory>("weapons");
  const inventoryCategories = useMemo(
    () =>
      Array.from(
        new Set(
          player.inventory.slots.map(
            (slot) => itemCatalog[slot.itemId]?.category ?? "utils"
          )
        )
      ),
    [player.inventory.slots]
  );
  const [sellCategory, setSellCategory] = useState<ShopCategory>(
    inventoryCategories[0] ?? "utils"
  );

  useEffect(() => {
    if (inventoryCategories.length === 0) {
      setSellCategory("utils");
      return;
    }
    if (!inventoryCategories.includes(sellCategory)) {
      setSellCategory(inventoryCategories[0]);
    }
  }, [inventoryCategories, sellCategory]);

  const handleCount = () => {
    setCount((current) => current + 1);
    dispatch({ type: "EARN_CURRENCY", payload: { copper: 1 } });
  };

  return (
    <section className="party-shell">
      <PlayerPanel />
      <section className="party-main">
        {mainView === "main" && (
          <PartyMainView
            count={count}
            copper={player.currency.copper}
            onCount={handleCount}
            onShop={() => setMainView("shop")}
            onBack={onBack}
          />
        )}
        {mainView === "shop" && (
          <ShopView
            shopSection={shopSection}
            buyCategory={buyCategory}
            upgradeCategory={upgradeCategory}
            sellCategory={sellCategory}
            inventoryCategories={inventoryCategories}
            inventorySlots={player.inventory.slots}
            onShopSectionChange={setShopSection}
            onBuyCategoryChange={setBuyCategory}
            onUpgradeCategoryChange={setUpgradeCategory}
            onSellCategoryChange={setSellCategory}
            onBack={() => setMainView("main")}
          />
        )}
      </section>
      <InventoryPanel slots={player.inventory.slots} />
    </section>
  );
};

export default PartyScreen;
