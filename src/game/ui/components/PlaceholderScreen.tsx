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

export default PlaceholderScreen;
