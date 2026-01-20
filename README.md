# UIRPG

Browser RPG starter built with Next.js, React, and Phaser.

## Getting started

```bash
npm install
npm run dev
```

## Structure

- `src/app`: Next.js App Router entrypoints.
- `src/game/domain`: Core RPG types (stats, items, skills, currency).
- `src/game/state`: Client state container and reducer.
- `src/game/phaser`: Phaser boot, scenes, and game config.
- `src/game/ui`: React shell and HUD panels.

## Notes

- The Phaser canvas is created client-side in `src/game/ui/GameCanvas.tsx`.
- Start wiring more systems by expanding the reducer and adding new scenes or services.
