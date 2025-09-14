import { MENU_BUTTON_ATLAS_KEY } from "../constants/keys";
import { MenuButton } from "../objects/MenuButton";

export class MainMenu extends Phaser.Scene {
  private selectedIndex = 0;
  private buttons: MenuButton[] = [];

  constructor() {
    super(MAIN_MENU_SCENE_NAME);
  }

  preload() {
    this.load.font(
      "Pixelify Sans",
      "assets/fonts/PixelifySans.ttf",
      "truetype",
    );

    this.load.atlas(
      MENU_BUTTON_ATLAS_KEY,
      "assets/sprites/menu_button_atlas.png",
      "assets/sprites/menu_button_atlas.json",
    );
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
    this.buttons.push(
      new MenuButton(
        this,
        this.cameras.main.centerX,
        this.cameras.main.centerY + 150,
        "Play",
        () => {
          this.destroy();
          this.scene.start("Game");
        },
      ),
    );

    this.buttons.push(
      new MenuButton(
        this,
        this.cameras.main.centerX,
        this.cameras.main.centerY + 230,
        "Options",
        () => {
          this.destroy();
          this.scene.start("Options");
        },
      ),
    );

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
    this.scene.stop("MainMenu");
  }
}

export const MAIN_MENU_SCENE_NAME = "MainMenu";
