import dynamic from "next/dynamic";

const GameShell = dynamic(() => import("@/game/ui/GameShell"), {
  ssr: false
});

export default function Home() {
  return (
    <main>
      <div className="page">
        <GameShell />
      </div>
    </main>
  );
}
