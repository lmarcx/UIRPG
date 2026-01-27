type Screen = "menu" | "new" | "load" | "settings" | "play";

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

export default MainMenu;
export type { Screen };
