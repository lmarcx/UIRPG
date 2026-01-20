import Phaser from "phaser";
import { GAME_HEIGHT, GAME_WIDTH } from "../constants";
import { SceneKeys } from "./sceneKeys";

export class WorldScene extends Phaser.Scene {
  private player?: Phaser.GameObjects.Arc;

  constructor() {
    super(SceneKeys.World);
  }

  create() {
    this.add.rectangle(0, 0, GAME_WIDTH, GAME_HEIGHT, 0x0c121b).setOrigin(0);

    const glow = this.add.circle(200, 220, 90, 0x1f2a3a, 0.35);
    glow.setBlendMode(Phaser.BlendModes.ADD);

    const ruins = this.add.rectangle(640, 300, 220, 140, 0x202b3b, 0.9);
    ruins.setStrokeStyle(2, 0x2b3a52, 0.8);

    this.player = this.add.circle(220, 260, 16, 0xe9b872);
    this.player.setStrokeStyle(2, 0x3a2f1d);

    const target = this.add.rectangle(720, 280, 28, 28, 0x79c2d0, 0.9);
    target.setStrokeStyle(2, 0x1f3c45, 0.9);
    target.setInteractive({ useHandCursor: true });
    target.on("pointerdown", () => {
      this.cameras.main.flash(150, 121, 194, 208);
    });

    this.input.on("pointerdown", (pointer: Phaser.Input.Pointer) => {
      this.movePlayer(pointer.worldX, pointer.worldY);
    });
  }

  private movePlayer(x: number, y: number) {
    if (!this.player) return;

    const clampedX = Phaser.Math.Clamp(x, 40, GAME_WIDTH - 40);
    const clampedY = Phaser.Math.Clamp(y, 40, GAME_HEIGHT - 40);

    this.tweens.add({
      targets: this.player,
      x: clampedX,
      y: clampedY,
      duration: Phaser.Math.Distance.Between(
        this.player.x,
        this.player.y,
        clampedX,
        clampedY
      ) * 6,
      ease: "Sine.easeInOut"
    });
  }
}
