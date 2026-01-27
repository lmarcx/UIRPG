"use client";

import { useState } from "react";
import { GameProvider } from "../state/GameState";
import { GameCanvas } from "./GameCanvas";
import MainMenu, { type Screen } from "./components/MainMenu";
import PartyScreen from "./components/PartyScreen";
import PlaceholderScreen from "./components/PlaceholderScreen";
import PlayerPanel from "./components/PlayerPanel";

export default function GameShell() {
  const [screen, setScreen] = useState<Screen>("menu");

  return (
    <GameProvider>
      {screen === "menu" && <MainMenu onSelect={setScreen} />}
      {screen === "new" && <PartyScreen onBack={() => setScreen("menu")} />}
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
