export class Game extends Phaser.Scene {
  constructor() {
    super("Game");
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
      this.scene.stop("Game");
      this.scene.start("MainMenu");
    });
  }
}
