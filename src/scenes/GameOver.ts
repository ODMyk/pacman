import { MenuButton } from "../objects/MenuButton";

import { MAIN_MENU_SCENE_NAME } from "./MainMenu";
export class GameOver extends Phaser.Scene {
  constructor() {
    super(GAME_OVER_SCENE_NAME);
  }

  create() {
    this.add
      .text(
        this.cameras.main.centerX,
        this.cameras.main.centerY - 40,
        "Game Over",
        textStyle,
      )
      .setOrigin(0.5);

    const button = new MenuButton(
      this,
      this.cameras.main.centerX,
      this.cameras.main.centerY + 50,
      "Menu",
    );

    button.setSelected(true);

    this.add.existing(button);

    this.input.keyboard
      ?.addKey(Phaser.Input.Keyboard.KeyCodes.ENTER)
      .on("down", () => {
        this.destroy();
        button.destroy();
        this.scene.start(MAIN_MENU_SCENE_NAME);
      });
  }

  private destroy() {
    this.scene.stop(GAME_OVER_SCENE_NAME);
  }
}

const textStyle = {
  fontFamily: "Pixelify Sans",
  fontSize: "28px",
  color: "#ffffff",
  align: "center",
};

export const GAME_OVER_SCENE_NAME = "Game Over";
