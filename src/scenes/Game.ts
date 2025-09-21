import { CONFIG_DIFFICLUTY_KEY } from "../constants/keys";
import { TILE_SIZE } from "../constants/tiles";
import type { Difficulty } from "../domain/Difficulty";
import type { GhostIntelligence } from "../domain/GhostIntelligence";
import { createGhostIntelligenceSetByDifficulty } from "../helpers/GhostIntelligence";

import { GAME_OVER_SCENE_NAME } from "./GameOver";

export const GAME_SCENE_NAME = "Game";

export const PLAYER_SPRITESHEET_KEY = "player-spritesheet";
export const PLAYER_MOVE_ANIM_KEY = "player-move";

export const COIN_SPRITESHEET_KEY = "coin-spritesheet";
export const COIN_SPIN_ANIM_KEY = "coin-spin";

export const GHOST_RED_SPRITESHEET_KEY = "ghost-red-spritesheet";
export const GHOST_BLUE_SPRITESHEET_KEY = "ghost-blue-spritesheet";
export const GHOST_GREEN_SPRITESHEET_KEY = "ghost-green-spritesheet";
export const GHOST_YELLOW_SPRITESHEET_KEY = "ghost-yellow-spritesheet";
export const GHOST_ORANGE_SPRITESHEET_KEY = "ghost-orange-spritesheet";
export const GHOST_RED_ANIM_KEY = "ghost-red-move";
export const GHOST_BLUE_ANIM_KEY = "ghost-blue-move";
export const GHOST_GREEN_ANIM_KEY = "ghost-green-move";
export const GHOST_YELLOW_ANIM_KEY = "ghost-yellow-move";
export const GHOST_ORANGE_ANIM_KEY = "ghost-orange-move";

export enum GhostType {
  Red = "red",
  Blue = "blue",
  Green = "green",
  Yellow = "yellow",
  Orange = "orange",
}

const GHOST_SPRITESHEET_BY_TYPE: Record<GhostType, string> = {
  [GhostType.Red]: GHOST_RED_SPRITESHEET_KEY,
  [GhostType.Blue]: GHOST_BLUE_SPRITESHEET_KEY,
  [GhostType.Green]: GHOST_GREEN_SPRITESHEET_KEY,
  [GhostType.Yellow]: GHOST_YELLOW_SPRITESHEET_KEY,
  [GhostType.Orange]: GHOST_ORANGE_SPRITESHEET_KEY,
};

const GHOST_ANIM_BY_TYPE: Record<GhostType, string> = {
  [GhostType.Red]: GHOST_RED_ANIM_KEY,
  [GhostType.Blue]: GHOST_BLUE_ANIM_KEY,
  [GhostType.Green]: GHOST_GREEN_ANIM_KEY,
  [GhostType.Yellow]: GHOST_YELLOW_ANIM_KEY,
  [GhostType.Orange]: GHOST_ORANGE_ANIM_KEY,
};

export class Game extends Phaser.Scene {
  private readonly PLAYER_SPEED = 120;
  private readonly GHOST_SPEED = 100;
  private readonly START_POSITION = new Phaser.Math.Vector2(1, 1);
  private readonly MAZE = [
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0, 1],
    [1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0, 1, 0, 1],
    [1, 0, 1, 1, 0, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 1, 0, 1],
    [1, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 1, 0, 1, 0, 1],
    [1, 0, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 0, 1],
    [1, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 0, 1],
    [1, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 1, 0, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  ];

  private readonly GHOSTS = [
    { type: GhostType.Red, position: new Phaser.Math.Vector2(1, 6) },
    { type: GhostType.Blue, position: new Phaser.Math.Vector2(15, 1) },
    { type: GhostType.Green, position: new Phaser.Math.Vector2(11, 9) },
  ];

  private currentDirection = new Phaser.Math.Vector2(1, 0);
  private nextDirection: Phaser.Math.Vector2 | null = null;
  private cursors: Phaser.Types.Input.Keyboard.CursorKeys | undefined;
  private player: Phaser.Physics.Arcade.Sprite | null = null;
  private coins: Phaser.Physics.Arcade.StaticGroup | null = null;
  private ghosts: Phaser.Physics.Arcade.Sprite[] = [];
  private ghostIntelligence: GhostIntelligence[] = [];
  private previousTurnPosition: Phaser.Math.Vector2 | null = null;

  constructor() {
    super(GAME_SCENE_NAME);
  }

  getCoordinates(positinon: Phaser.Math.Vector2): Phaser.Math.Vector2 {
    return new Phaser.Math.Vector2(
      positinon.x * TILE_SIZE + TILE_SIZE / 2,
      positinon.y * TILE_SIZE + TILE_SIZE / 2,
    );
  }

  getPosition({
    x,
    y,
    direction,
  }: {
    x: number;
    y: number;
    direction: Phaser.Math.Vector2;
  }): Phaser.Math.Vector2 {
    const positionX = Math.floor(x / TILE_SIZE - 0.5 * direction.x);
    const positionY = Math.floor(y / TILE_SIZE - 0.5 * direction.y);

    return new Phaser.Math.Vector2(positionX, positionY);
  }

  preload() {
    this.load.spritesheet(PLAYER_SPRITESHEET_KEY, "assets/sprites/pacman.png", {
      frameWidth: 16,
      frameHeight: 16,
    });

    this.load.spritesheet(COIN_SPRITESHEET_KEY, "assets/sprites/coin.png", {
      frameWidth: 16,
      frameHeight: 16,
    });

    this.load.spritesheet(
      GHOST_RED_SPRITESHEET_KEY,
      "assets/sprites/ghost_red.png",
      {
        frameWidth: 16,
        frameHeight: 16,
      },
    );

    this.load.spritesheet(
      GHOST_BLUE_SPRITESHEET_KEY,
      "assets/sprites/ghost_blue.png",
      {
        frameWidth: 16,
        frameHeight: 16,
      },
    );

    this.load.spritesheet(
      GHOST_GREEN_SPRITESHEET_KEY,
      "assets/sprites/ghost_green.png",
      {
        frameWidth: 16,
        frameHeight: 16,
      },
    );

    this.load.spritesheet(
      GHOST_ORANGE_SPRITESHEET_KEY,
      "assets/sprites/ghost_orange.png",
      {
        frameWidth: 16,
        frameHeight: 16,
      },
    );

    this.load.spritesheet(
      GHOST_YELLOW_SPRITESHEET_KEY,
      "assets/sprites/ghost_yellow.png",
      {
        frameWidth: 16,
        frameHeight: 16,
      },
    );
  }

  create() {
    const difficulty = this.registry.get(CONFIG_DIFFICLUTY_KEY) as Difficulty;

    this.anims.create({
      key: PLAYER_MOVE_ANIM_KEY,
      frames: this.anims.generateFrameNumbers(PLAYER_SPRITESHEET_KEY, {
        start: 0,
        end: 7,
      }),
      frameRate: 10,
      repeat: -1,
    });

    this.anims.create({
      key: COIN_SPIN_ANIM_KEY,
      frames: this.anims.generateFrameNumbers(COIN_SPRITESHEET_KEY, {
        start: 0,
        end: 7,
      }),
      frameRate: 10,
      repeat: -1,
    });

    this.anims.create({
      key: GHOST_YELLOW_ANIM_KEY,
      frames: this.anims.generateFrameNumbers(GHOST_YELLOW_SPRITESHEET_KEY, {
        start: 0,
        end: 7,
      }),
      frameRate: 10,
      repeat: -1,
    });

    this.anims.create({
      key: GHOST_BLUE_ANIM_KEY,
      frames: this.anims.generateFrameNumbers(GHOST_BLUE_SPRITESHEET_KEY, {
        start: 0,
        end: 7,
      }),
      frameRate: 10,
      repeat: -1,
    });

    this.anims.create({
      key: GHOST_GREEN_ANIM_KEY,
      frames: this.anims.generateFrameNumbers(GHOST_GREEN_SPRITESHEET_KEY, {
        start: 0,
        end: 7,
      }),
      frameRate: 10,
      repeat: -1,
    });

    this.anims.create({
      key: GHOST_ORANGE_ANIM_KEY,
      frames: this.anims.generateFrameNumbers(GHOST_ORANGE_SPRITESHEET_KEY, {
        start: 0,
        end: 7,
      }),
      frameRate: 10,
      repeat: -1,
    });

    this.anims.create({
      key: GHOST_RED_ANIM_KEY,
      frames: this.anims.generateFrameNumbers(GHOST_RED_SPRITESHEET_KEY, {
        start: 0,
        end: 7,
      }),
      frameRate: 10,
      repeat: -1,
    });

    this.coins = this.physics.add.staticGroup();
    this.drawMaze();
    this.cursors = this.input.keyboard?.createCursorKeys();

    const startCoords = this.getCoordinates(this.START_POSITION);

    this.player = this.physics.add.sprite(
      startCoords.x,
      startCoords.y,
      PLAYER_SPRITESHEET_KEY,
    );

    this.player.setOrigin(0.5, 0.5);
    this.player.play(PLAYER_MOVE_ANIM_KEY);
    this.coins.playAnimation(COIN_SPIN_ANIM_KEY);

    this.physics.add.collider(this.player, this.coins, (_player, coin) => {
      coin.destroy();
    });

    this.ghosts.forEach((ghost) => {
      if (!this.player) {
        return;
      }

      const intelligenceSet =
        createGhostIntelligenceSetByDifficulty(difficulty);

      this.ghostIntelligence.push(
        intelligenceSet[Math.floor(Math.random() * intelligenceSet.length)],
      );

      this.physics.add.collider(this.player, ghost, () => {
        this.destroy();
        this.scene.start(GAME_OVER_SCENE_NAME);
      });
    });
  }

  destroy() {
    this.ghosts.forEach((ghost) => {
      ghost.destroy();
    });

    this.coins?.destroy();
    this.player?.destroy();

    this.ghosts = [];
    this.ghostIntelligence = [];
    this.cursors = undefined;
    this.currentDirection = new Phaser.Math.Vector2(1, 0);
    this.nextDirection = null;
    this.player = null;
    this.previousTurnPosition = null;
    this.coins = null;

    this.scene.stop(GAME_SCENE_NAME);
  }

  checkInput() {
    if (!this.cursors) {
      return;
    }

    if (this.cursors.up.isDown) {
      this.nextDirection = new Phaser.Math.Vector2(0, -1);
    } else if (this.cursors.down.isDown) {
      this.nextDirection = new Phaser.Math.Vector2(0, 1);
    } else if (this.cursors.left.isDown) {
      this.nextDirection = new Phaser.Math.Vector2(-1, 0);
    } else if (this.cursors.right.isDown) {
      this.nextDirection = new Phaser.Math.Vector2(1, 0);
    }
  }

  handleMovement() {
    if (!this.player || !this.player.body) {
      return;
    }

    const { x: playerGridX, y: playerGridY } = this.getPosition({
      x: this.player.x,
      y: this.player.y,
      direction: this.currentDirection,
    });

    const onGridCenter =
      Math.abs(this.player.x - playerGridX * TILE_SIZE) <= TILE_SIZE / 2 + 5 &&
      Math.abs(this.player.y - playerGridY * TILE_SIZE) <= TILE_SIZE / 2 + 5;

    if (
      this.nextDirection &&
      !this.currentDirection.equals(this.nextDirection) &&
      (!this.previousTurnPosition ||
        !this.previousTurnPosition.equals(
          new Phaser.Math.Vector2(playerGridX, playerGridY),
        ))
    ) {
      if (
        onGridCenter &&
        this.canMove(playerGridX, playerGridY, this.nextDirection)
      ) {
        this.currentDirection = this.nextDirection;
        this.nextDirection = null;

        this.previousTurnPosition = new Phaser.Math.Vector2(
          playerGridX,
          playerGridY,
        );
      }
    }

    if (!this.canMove(playerGridX, playerGridY, this.currentDirection)) {
      this.player.setVelocity(0, 0);
      return;
    }

    this.player.setVelocity(
      this.currentDirection.x * this.PLAYER_SPEED,
      this.currentDirection.y * this.PLAYER_SPEED,
    );

    if (this.currentDirection.x === 1) {
      this.player.setFlipX(false);
      this.player.setAngle(0);
    } else if (this.currentDirection.x === -1) {
      this.player.setFlipX(true);
      this.player.setAngle(0);
    } else if (this.currentDirection.y === -1) {
      this.player.setFlipX(false);
      this.player.setAngle(-90);
    } else if (this.currentDirection.y === 1) {
      this.player.setFlipX(false);
      this.player.setAngle(90);
    }
  }

  canMove(gridX: number, gridY: number, direction: Phaser.Math.Vector2) {
    const nextX = gridX + direction.x;
    const nextY = gridY + direction.y;

    if (
      nextX >= 0 &&
      nextY >= 0 &&
      nextY < this.MAZE.length &&
      nextX < this.MAZE[0].length
    ) {
      return this.MAZE[nextY][nextX] === 0;
    }

    return false;
  }

  drawMaze() {
    if (!this.coins) {
      return;
    }

    const graphics = this.add.graphics();
    graphics.fillStyle(0x34495e, 1);

    for (let y = 0; y < this.MAZE.length; y++) {
      for (let x = 0; x < this.MAZE[y].length; x++) {
        const tileX = x * TILE_SIZE + TILE_SIZE / 2;
        const tileY = y * TILE_SIZE + TILE_SIZE / 2;

        if (this.MAZE[y][x] === 1) {
          graphics.fillRect(
            tileX - TILE_SIZE / 2,
            tileY - TILE_SIZE / 2,
            TILE_SIZE,
            TILE_SIZE,
          );
        } else {
          this.coins.create(tileX, tileY, COIN_SPRITESHEET_KEY);
        }
      }
    }

    this.GHOSTS.forEach(({ position, type: ghostType }) => {
      const coords = this.getCoordinates(position);

      const ghost = this.physics.add.sprite(
        coords.x,
        coords.y,
        GHOST_SPRITESHEET_BY_TYPE[ghostType],
      );

      ghost.setOrigin(0.5, 0.5);
      ghost.setPushable(false);

      ghost.play(GHOST_ANIM_BY_TYPE[ghostType]);

      this.ghosts.push(ghost);
    });
  }

  update() {
    this.checkInput();
    this.handleMovement();

    this.ghostIntelligence.forEach((ghostAi, index) => {
      if (!this.player) {
        return;
      }

      const otherGhostPositions = this.ghosts
        .filter((_, i) => i !== index)
        .map((ghost) => {
          const { x: vX, y: vY } =
            ghost.body?.velocity ?? Phaser.Math.Vector2.ZERO;

          return this.getPosition({
            x: ghost.x,
            y: ghost.y,
            direction: new Phaser.Math.Vector2(Math.sign(vX), Math.sign(vY)),
          });
        });

      const { x: vX, y: vY } =
        this.ghosts[index].body?.velocity ?? Phaser.Math.Vector2.ZERO;

      ghostAi.update({
        ghostBody: this.ghosts[index],
        ghostPosition: this.getPosition({
          x: this.ghosts[index].x,
          y: this.ghosts[index].y,
          direction: new Phaser.Math.Vector2(Math.sign(vX), Math.sign(vY)),
        }),
        playerPosition: this.getPosition({
          x: this.player.x,
          y: this.player.y,
          direction: this.currentDirection,
        }),
        maze: this.MAZE,
        otherGhosts: otherGhostPositions,
        ghostSpeed: this.GHOST_SPEED,
        playerDirection: this.currentDirection,
      });
    });
  }
}
