import type {
  GhostIntelligence,
  GhostIntelligenceUpdateParams,
} from "../../domain/GhostIntelligence";
import { findShortestPathDirection } from "../findShortestPathDirection";

function getRandomPosition(maze: number[][]) {
  return new Phaser.Math.Vector2(
    Math.floor(Math.random() * maze[0].length),
    Math.floor(Math.random() * maze.length),
  );
}

export class GhostIntelligencePatrol implements GhostIntelligence {
  private startPosition: Phaser.Math.Vector2 | null = null;
  private endPosition: Phaser.Math.Vector2 | null = null;
  private isReverse = false;

  update({
    maze,
    ghostBody,
    ghostSpeed,
    ghostPosition,
  }: GhostIntelligenceUpdateParams) {
    if (this.startPosition === null || this.endPosition === null) {
      this.startPosition = ghostPosition;
      let randomPosition = getRandomPosition(maze);

      while (
        maze[randomPosition.y][randomPosition.x] === 1 ||
        Phaser.Math.Distance.Snake(
          randomPosition.x,
          randomPosition.y,
          this.startPosition.x,
          this.startPosition.y,
        ) < 12
      ) {
        randomPosition = getRandomPosition(maze);
      }

      this.endPosition = randomPosition;
    }

    if (
      (this.isReverse && ghostPosition.equals(this.startPosition)) ||
      (!this.isReverse && ghostPosition.equals(this.endPosition))
    ) {
      this.isReverse = !this.isReverse;
    }

    const direction = this.isReverse
      ? findShortestPathDirection(ghostPosition, this.startPosition, maze)
      : findShortestPathDirection(ghostPosition, this.endPosition, maze);

    if (!direction) {
      console.error("A ghost patrol can't find path, is it stuck ?");
      return;
    }

    ghostBody.setVelocity(direction.x * ghostSpeed, direction.y * ghostSpeed);
  }
}
