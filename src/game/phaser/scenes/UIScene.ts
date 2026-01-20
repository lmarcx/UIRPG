import Phaser from "phaser";
import { SceneKeys } from "./sceneKeys";

export class UIScene extends Phaser.Scene {
  constructor() {
    super(SceneKeys.UI);
  }

  create() {
    const help = this.add
      .text(20, 20, "Click to move. Click the relic to pulse the sky.", {
        color: "#b5bfcc",
        fontSize: "14px",
        fontFamily: "Space Grotesk, sans-serif"
      })
      .setAlpha(0.9);

    this.tweens.add({
      targets: help,
      alpha: 0.4,
      yoyo: true,
      duration: 1600,
      repeat: -1
    });
  }
}
