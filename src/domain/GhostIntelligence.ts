export interface GhostIntelligenceUpdateParams {
  ghostBody: Phaser.Physics.Arcade.Sprite;
  ghostPosition: Phaser.Math.Vector2;
  playerPosition: Phaser.Math.Vector2;
  playerDirection: Phaser.Math.Vector2;
  maze: number[][];
  otherGhosts: Phaser.Math.Vector2[];
  ghostSpeed: number;
}

export interface GhostIntelligence {
  update(params: GhostIntelligenceUpdateParams): void;
}
