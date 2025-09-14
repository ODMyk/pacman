import { CONFIG_DIFFICLUTY_KEY } from "@constants/keys";
import { Difficulty } from "@domain/Difficulty";

import { MenuButton } from "@objects/MenuButton";

import { MAIN_MENU_SCENE_NAME } from "./MainMenu";

const translateDifficulty = {
  [Difficulty.Easy]: "Easy",
  [Difficulty.Normal]: "Normal",
  [Difficulty.Hard]: "Hard",
};

export class Options extends Phaser.Scene {
  private selectedIndex: number = 0;
  private buttons: MenuButton[] = [];

  constructor() {
    super(OPTIONS_SCENE_NAME);
  }

  private updateSelection() {
    this.buttons.forEach((button, index) => {
      button.setSelected(index === this.selectedIndex);
    });
  }

  private executeSelected() {
    this.buttons[this.selectedIndex].click();
  }

  create() {
    this.selectedIndex = Object.values(Difficulty).indexOf(
      this.registry.get(CONFIG_DIFFICLUTY_KEY) as Difficulty,
    );

    this.add
      .text(
        this.cameras.main.centerX,
        this.cameras.main.centerY - 40 * Object.values(Difficulty).length,
        "Choose difficulty",
        textStyle,
      )
      .setOrigin(0.5);

    Object.values(Difficulty).forEach((difficulty, index) => {
      this.buttons.push(
        new MenuButton(
          this,
          this.cameras.main.centerX,
          this.cameras.main.centerY -
            80 * (Object.values(Difficulty).length - index - 2.5),
          translateDifficulty[difficulty],
          () => {
            this.registry.set(CONFIG_DIFFICLUTY_KEY, difficulty);
            this.destroy();
            this.scene.start(MAIN_MENU_SCENE_NAME);
          },
        ),
      );
    });

    this.buttons.forEach((button) => {
      button.registerHover(() => {
        this.selectedIndex = this.buttons.indexOf(button);
        this.updateSelection();
      });
    });

    this.updateSelection();

    this.input.keyboard
      ?.addKey(Phaser.Input.Keyboard.KeyCodes.ENTER)
      .on("down", () => {
        this.executeSelected();
      });

    this.input.keyboard
      ?.addKey(Phaser.Input.Keyboard.KeyCodes.UP)
      .on("down", () => {
        this.selectedIndex =
          (this.selectedIndex - 1 + this.buttons.length) % this.buttons.length;

        this.updateSelection();
      });

    this.input.keyboard
      ?.addKey(Phaser.Input.Keyboard.KeyCodes.DOWN)
      .on("down", () => {
        this.selectedIndex = (this.selectedIndex + 1) % this.buttons.length;
        this.updateSelection();
      });
  }

  private destroy() {
    this.buttons.forEach((button) => {
      button.destroy();
    });

    this.buttons = [];
    this.selectedIndex = 0;
    this.scene.stop(OPTIONS_SCENE_NAME);
  }
}

const textStyle = {
  fontFamily: "Pixelify Sans",
  fontSize: "28px",
  color: "#ffffff",
  align: "center",
};

export const OPTIONS_SCENE_NAME = "Options";
