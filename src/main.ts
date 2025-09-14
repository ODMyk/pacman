import Phaser from "phaser";

import { CONFIG_DIFFICLUTY_KEY } from "./constants/keys";
import { Difficulty } from "./domain/Difficulty";
import { Game } from "./scenes/Game";
import { MainMenu } from "./scenes/MainMenu";
import { Options } from "./scenes/Options";

const config: Phaser.Types.Core.GameConfig = {
  title: "Pacman",
  type: Phaser.AUTO,
  width: window.innerWidth,
  height: window.innerHeight,
  scene: [MainMenu, Options, Game],
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
};

const game = new Phaser.Game(config);

game.registry.set(CONFIG_DIFFICLUTY_KEY, Difficulty.Normal);
