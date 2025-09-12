export class MainMenu extends Phaser.Scene {
  constructor() {
    super("MainMenu");
  }

  create() {
    this.add
      .text(
        this.cameras.main.centerX,
        this.cameras.main.centerY,
        "Press Enter to start",
        { fontStyle: "Italic" },
      )
      .setOrigin(0.5);

    this.input.keyboard
      ?.addKey(Phaser.Input.Keyboard.KeyCodes.ENTER)
      .on("down", () => {
        this.scene.stop("MainMenu");
        this.scene.start("Game");
      });
  }
}
