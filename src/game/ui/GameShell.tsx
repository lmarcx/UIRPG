"use client";

import { GameProvider, useGameState } from "../state/GameState";
import { GameCanvas } from "./GameCanvas";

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

export default function GameShell() {
  return (
    <GameProvider>
      <PlayerPanel />
      <section className="game-shell">
        <header className="game-header">
          <h1>UIRPG</h1>
          <span>Point and Click RPG</span>
        </header>
        <GameCanvas />
      </section>
    </GameProvider>
  );
}
