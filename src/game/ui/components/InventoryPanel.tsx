import type { InventorySlot } from "../../domain";
import { itemCatalog } from "../shopData";

const InventoryPanel = ({ slots }: { slots: InventorySlot[] }) => {
  return (
    <aside className="menu-card inventory-card">
      <h2>Inventory</h2>
      <div className="inventory-head">
        <span>Item</span>
        <span>Qty</span>
        <span>Value</span>
      </div>
      <div className="inventory-list">
        {slots.map((slot) => {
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
    </aside>
  );
};

export default InventoryPanel;
