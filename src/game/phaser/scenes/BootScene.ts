import Phaser from "phaser";
import { SceneKeys } from "./sceneKeys";

export class BootScene extends Phaser.Scene {
  constructor() {
    super(SceneKeys.Boot);
  }

  create() {
    this.scene.start(SceneKeys.World);
    this.scene.launch(SceneKeys.UI);
  }
}
