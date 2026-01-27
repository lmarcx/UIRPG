const PartyMainView = ({
  count,
  copper,
  onCount,
  onShop,
  onBack
}: {
  count: number;
  copper: number;
  onCount: () => void;
  onShop: () => void;
  onBack: () => void;
}) => {
  return (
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
              <p className="counter-value">{copper}</p>
            </div>
          </div>
          <button className="counter-button" onClick={onCount}>
            Gain Copper
          </button>
        </div>
        <div className="main-actions">
          <button className="menu-button" onClick={onShop}>
            Shop
          </button>
          <button className="menu-button subtle" onClick={onBack}>
            Back to Menu
          </button>
        </div>
      </div>
    </>
  );
};

export default PartyMainView;
