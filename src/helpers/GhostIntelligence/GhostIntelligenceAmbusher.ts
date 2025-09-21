import type {
  GhostIntelligence,
  GhostIntelligenceUpdateParams,
} from "../../domain/GhostIntelligence";
import { findShortestPathDirection } from "../findShortestPathDirection";

export class GhostIntelligenceAmbusher implements GhostIntelligence {
  private readonly PREDICTION_DISTANCE = 4;

  public update({
    ghostBody,
    ghostPosition,
    playerPosition,
    playerDirection,
    maze,
    ghostSpeed,
  }: GhostIntelligenceUpdateParams) {
    let predictedPosition: { x: number; y: number } | null = null;

    for (let i = this.PREDICTION_DISTANCE; i > 0; i--) {
      predictedPosition = {
        x: playerPosition.x + playerDirection.x * i,
        y: playerPosition.y + playerDirection.y * i,
      };

      if (
        predictedPosition.x >= 0 &&
        predictedPosition.y >= 0 &&
        predictedPosition.y < maze.length &&
        predictedPosition.x < maze[0].length &&
        maze[predictedPosition.y][predictedPosition.x] === 0
      ) {
        break;
      }
    }

    if (!predictedPosition) {
      predictedPosition = playerPosition;
    }

    const bestDirection = findShortestPathDirection(
      ghostPosition,
      predictedPosition,
      maze,
    );

    if (!bestDirection) {
      console.error("A ghost ambusher can't find path, is it stuck ?");
      return;
    }

    ghostBody.setVelocity(
      bestDirection.x * ghostSpeed,
      bestDirection.y * ghostSpeed,
    );
  }
}
