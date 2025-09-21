import type {
  GhostIntelligence,
  GhostIntelligenceUpdateParams,
} from "../../domain/GhostIntelligence";
import { getPossibleDirections } from "../getPossibleDirections";

export class GhostIntelligenceRandom implements GhostIntelligence {
  private currentDirection: Phaser.Math.Vector2 = Phaser.Math.Vector2.ZERO;
  private previousTurnPosition: Phaser.Math.Vector2 | null = null;

  public update({
    ghostBody,
    ghostPosition,
    maze,
    ghostSpeed,
  }: GhostIntelligenceUpdateParams): void {
    if (!this.previousTurnPosition) {
      this.previousTurnPosition = ghostPosition;
    }

    const possibleDirections = getPossibleDirections(ghostPosition, maze);

    if (this.currentDirection.equals(Phaser.Math.Vector2.ZERO)) {
      this.currentDirection =
        possibleDirections[
          Math.floor(Math.random() * possibleDirections.length)
        ];

      ghostBody.setVelocity(
        this.currentDirection.x * ghostSpeed,
        this.currentDirection.y * ghostSpeed,
      );

      this.previousTurnPosition = ghostPosition;

      return;
    }

    const otherDirections = possibleDirections.filter(
      (direction) =>
        !direction.equals(this.currentDirection) &&
        (!this.previousTurnPosition ||
          !this.previousTurnPosition.equals(ghostPosition)),
    );

    const shouldChangeDirection =
      !possibleDirections.some((direction) =>
        direction.equals(this.currentDirection),
      ) || otherDirections.length > 1;

    if (shouldChangeDirection) {
      this.previousTurnPosition = ghostPosition;

      const randomDirection =
        possibleDirections[
          Math.floor(Math.random() * possibleDirections.length)
        ];

      this.currentDirection = randomDirection;

      ghostBody.setVelocity(
        randomDirection.x * ghostSpeed,
        randomDirection.y * ghostSpeed,
      );
    }
  }
}
