import { MENU_BUTTON_ATLAS_KEY } from "../constants/keys";

export class MenuButton extends Phaser.GameObjects.Container {
  private buttonText: Phaser.GameObjects.Text;
  private background: Phaser.GameObjects.Image;
  private selected = false;

  constructor(
    scene: Phaser.Scene,
    x: number,
    y: number,
    text: string,
    onClick?: () => void,
  ) {
    super(scene, x, y);

    this.background = new Phaser.GameObjects.Image(
      this.scene,
      0,
      0,
      MENU_BUTTON_ATLAS_KEY,
      "normal",
    ).setScale(2);

    this.background.setInteractive({ useHandCursor: true });

    this.buttonText = new Phaser.GameObjects.Text(
      this.scene,
      0,
      0,
      text,
      normalButtonStyle,
    ).setOrigin(0.5);

    this.add([this.background, this.buttonText]);
    this.setSize(this.background.width, this.background.height);

    this.background.on("pointerdown", () => {
      if (this.selected) onClick?.();
    });

    scene.add.existing(this);
  }

  public registerHover(callback: () => void) {
    this.background.on("pointerover", () => {
      callback();
    });
  }

  public click() {
    this.background.emit("pointerdown");
  }

  public setSelected(selected: boolean) {
    this.selected = selected;

    if (selected) {
      this.buttonText.setStyle(selectedButtonStyle);
      this.background.setTexture(MENU_BUTTON_ATLAS_KEY, "selected");
    } else {
      this.buttonText.setStyle(normalButtonStyle);
      this.background.setTexture(MENU_BUTTON_ATLAS_KEY, "normal");
    }
  }
}

const normalButtonStyle = {
  fontFamily: "Pixelify Sans",
  fontSize: "32px",
  color: "#ffffff",
  align: "center",
};

const selectedButtonStyle = {
  fontFamily: "Pixelify Sans",
  fontSize: "32px",
  color: "#ffff00",
  align: "center",
};
