import Phaser from "phaser";

import { Game } from "./scenes/Game";
import { MainMenu } from "./scenes/MainMenu";

const config: Phaser.Types.Core.GameConfig = {
  title: "Pacman",
  type: Phaser.AUTO,
  width: window.innerWidth,
  height: window.innerHeight,
  scene: [MainMenu, Game],
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
};

new Phaser.Game(config);
