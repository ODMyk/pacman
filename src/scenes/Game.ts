import { MAIN_MENU_SCENE_NAME } from "./MainMenu";

export class Game extends Phaser.Scene {
  constructor() {
    super(GAME_SCENE_NAME);
  }

  create() {
    this.add
      .text(
        this.cameras.main.centerX,
        this.cameras.main.centerY,
        "Here will be the game",
        { fontStyle: "Bold" },
      )
      .setOrigin(0.5);

    const backspaceKey = this.input.keyboard?.addKey(
      Phaser.Input.Keyboard.KeyCodes.BACKSPACE,
    );

    backspaceKey?.on("down", () => {
      console.log("backspace");
      this.scene.stop(GAME_SCENE_NAME);
      this.scene.start(MAIN_MENU_SCENE_NAME);
    });
  }
}

export const GAME_SCENE_NAME = "Game";
