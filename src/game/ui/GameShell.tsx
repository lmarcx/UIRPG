"use client";

import { useState } from "react";
import { GameProvider, useGameDispatch, useGameState } from "../state/GameState";
import { GameCanvas } from "./GameCanvas";

type Screen = "menu" | "new" | "load" | "settings" | "play";

type ShopCategory = "weapons" | "armors" | "utils" | "structures";

const itemCatalog: Record<string, { name: string; value: number; category: ShopCategory }> = {
  "item-herb": { name: "Healing Herb", value: 4, category: "utils" }
};

const PlayerPanel = () => {
  const { player, region } = useGameState();

  return (
    <aside className="panel">
      <h2>{player.name}</h2>
      <p className="muted">Region: {region}</p>
      <div className="stat-grid">
        <div className="stat">
          <span>HP</span>
          <span>
            {player.stats.hp}/{player.stats.maxHp}
          </span>
        </div>
        <div className="stat">
          <span>Level</span>
          <span>{player.level.current}</span>
        </div>
        <div className="stat">
          <span>Attack</span>
          <span>{player.stats.attack}</span>
        </div>
        <div className="stat">
          <span>Defense</span>
          <span>{player.stats.defense}</span>
        </div>
        <div className="stat">
          <span>Agility</span>
          <span>{player.stats.agility}</span>
        </div>
        <div className="stat">
          <span>Luck</span>
          <span>{player.stats.luck}</span>
        </div>
      </div>
      <div className="stat-grid">
        <div className="stat">
          <span>Gold</span>
          <span>{player.currency.gold}</span>
        </div>
        <div className="stat">
          <span>Silver</span>
          <span>{player.currency.silver}</span>
        </div>
        <div className="stat">
          <span>Copper</span>
          <span>{player.currency.copper}</span>
        </div>
        <div className="stat">
          <span>Items</span>
          <span>
            {player.inventory.slots.reduce((total, slot) => total + slot.quantity, 0)}
            /{player.inventory.capacity}
          </span>
        </div>
      </div>
      <p className="muted" style={{ marginTop: 16 }}>
        Skills: {player.skills.map((skill) => skill.name).join(", ")}
      </p>
    </aside>
  );
};

const MainMenu = ({ onSelect }: { onSelect: (screen: Screen) => void }) => {
  return (
    <section className="menu-shell">
      <header className="menu-header">
        <h1>UIRPG</h1>
        <p className="muted">Choose your path before you enter Copperwood Crossing.</p>
      </header>
      <div className="menu-card">
        <h2>Main Menu</h2>
        <div className="menu-actions">
          <button className="menu-button" onClick={() => onSelect("new")}>
            New Party
          </button>
          <button className="menu-button" onClick={() => onSelect("load")}>
            Load Party
          </button>
          <button className="menu-button" onClick={() => onSelect("settings")}>
            Settings
          </button>
        </div>
      </div>
    </section>
  );
};

const PlaceholderScreen = ({
  title,
  description,
  onBack
}: {
  title: string;
  description: string;
  onBack: () => void;
}) => {
  return (
    <section className="menu-shell">
      <header className="menu-header">
        <h1>{title}</h1>
        <p className="muted">{description}</p>
      </header>
      <div className="menu-card">
        <p className="muted">This screen is not wired yet.</p>
        <button className="menu-button" onClick={onBack} style={{ marginTop: 16 }}>
          Back to Menu
        </button>
      </div>
    </section>
  );
};

const NewPartyScreen = ({ onBack }: { onBack: () => void }) => {
  const { player } = useGameState();
  const dispatch = useGameDispatch();
  const [count, setCount] = useState(0);
  const [mainView, setMainView] = useState<"main" | "shop">("main");
  const [shopSection, setShopSection] = useState<"buy" | "sell" | "upgrade">("buy");
  const [buyCategory, setBuyCategory] = useState<ShopCategory>("weapons");
  const [upgradeCategory, setUpgradeCategory] = useState<ShopCategory>("weapons");
  const inventoryCategories = Array.from(
    new Set(
      player.inventory.slots.map(
        (slot) => itemCatalog[slot.itemId]?.category ?? "utils"
      )
    )
  );
  const [sellCategory, setSellCategory] = useState<ShopCategory>(
    inventoryCategories[0] ?? "utils"
  );

  const handleCount = () => {
    setCount((current) => current + 1);
    dispatch({ type: "EARN_CURRENCY", payload: { copper: 1 } });
  };

  return (
    <section className="party-shell">
      <PlayerPanel />
      <section className="party-main">
        {mainView === "main" && (
          <>
            <header className="party-header">
              <h1>New Party</h1>
              <p className="muted">Tap the button to earn copper. Each count grants +1 copper.</p>
            </header>
            <div className="menu-card counter-card">
              <div className="counter-panel">
                <div className="counter-display">
                  <div>
                    <p className="counter-label">Counter</p>
                    <p className="counter-value">{count}</p>
                  </div>
                  <div>
                    <p className="counter-label">Copper</p>
                    <p className="counter-value">{player.currency.copper}</p>
                  </div>
                </div>
                <button className="counter-button" onClick={handleCount}>
                  Gain Copper
                </button>
              </div>
              <div className="main-actions">
                <button className="menu-button" onClick={() => setMainView("shop")}>
                  Shop
                </button>
                <button className="menu-button subtle" onClick={onBack}>
                  Back to Menu
                </button>
              </div>
            </div>
          </>
        )}
        {mainView === "shop" && (
          <>
            <header className="party-header">
              <h1>Shop</h1>
              <p className="muted">Browse items for sale. Pricing is placeholder.</p>
            </header>
            <div className="menu-card shop-card">
              <div className="shop-tabs">
                <button
                  className={`shop-tab ${shopSection === "buy" ? "active" : ""}`}
                  onClick={() => setShopSection("buy")}
                >
                  Buy
                </button>
                <button
                  className={`shop-tab ${shopSection === "sell" ? "active" : ""}`}
                  onClick={() => setShopSection("sell")}
                >
                  Sell
                </button>
                <button
                  className={`shop-tab ${shopSection === "upgrade" ? "active" : ""}`}
                  onClick={() => setShopSection("upgrade")}
                >
                  Upgrade
                </button>
              </div>
              {shopSection === "buy" && (
                <>
                  <div className="shop-subtabs">
                    <button
                      className={`shop-subtab ${buyCategory === "weapons" ? "active" : ""}`}
                      onClick={() => setBuyCategory("weapons")}
                    >
                      Weapons
                    </button>
                    <button
                      className={`shop-subtab ${buyCategory === "armors" ? "active" : ""}`}
                      onClick={() => setBuyCategory("armors")}
                    >
                      Armors
                    </button>
                    <button
                      className={`shop-subtab ${buyCategory === "utils" ? "active" : ""}`}
                      onClick={() => setBuyCategory("utils")}
                    >
                      Utils
                    </button>
                    <button
                      className={`shop-subtab ${
                        buyCategory === "structures" ? "active" : ""
                      }`}
                      onClick={() => setBuyCategory("structures")}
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
                          <span>∞</span>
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
                        onClick={() => setSellCategory(category)}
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
                    {player.inventory.slots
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
                      onClick={() => setUpgradeCategory("weapons")}
                    >
                      Weapons
                    </button>
                    <button
                      className={`shop-subtab ${upgradeCategory === "armors" ? "active" : ""}`}
                      onClick={() => setUpgradeCategory("armors")}
                    >
                      Armors
                    </button>
                    <button
                      className={`shop-subtab ${upgradeCategory === "utils" ? "active" : ""}`}
                      onClick={() => setUpgradeCategory("utils")}
                    >
                      Utils
                    </button>
                    <button
                      className={`shop-subtab ${
                        upgradeCategory === "structures" ? "active" : ""
                      }`}
                      onClick={() => setUpgradeCategory("structures")}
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
              <button className="menu-button subtle" onClick={() => setMainView("main")}>
                Back
              </button>
            </div>
          </>
        )}
      </section>
      <aside className="menu-card inventory-card">
        <h2>Inventory</h2>
        <div className="inventory-head">
          <span>Item</span>
          <span>Qty</span>
          <span>Value</span>
        </div>
        <div className="inventory-list">
          {player.inventory.slots.map((slot) => {
            const item = itemCatalog[slot.itemId] ?? {
              name: slot.itemId,
              value: 0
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
      </aside>
    </section>
  );
};

export default function GameShell() {
  const [screen, setScreen] = useState<Screen>("menu");

  return (
    <GameProvider>
      {screen === "menu" && <MainMenu onSelect={setScreen} />}
      {screen === "new" && <NewPartyScreen onBack={() => setScreen("menu")} />}
      {screen === "load" && (
        <PlaceholderScreen
          title="Load Party"
          description="Resume a saved adventure."
          onBack={() => setScreen("menu")}
        />
      )}
      {screen === "settings" && (
        <PlaceholderScreen
          title="Settings"
          description="Tune the world to your liking."
          onBack={() => setScreen("menu")}
        />
      )}
      {screen === "play" && (
        <>
          <PlayerPanel />
          <section className="game-shell">
            <header className="game-header">
              <h1>UIRPG</h1>
              <span>Point and Click RPG</span>
            </header>
            <GameCanvas />
          </section>
        </>
      )}
    </GameProvider>
  );
}
