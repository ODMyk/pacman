import type {
  GhostIntelligence,
  GhostIntelligenceUpdateParams,
} from "../../domain/GhostIntelligence";
import { findShortestPathDirection } from "../findShortestPathDirection";

export class GhostIntelligenceChaser implements GhostIntelligence {
  public update({
    ghostBody,
    ghostPosition,
    playerPosition,
    maze,
    ghostSpeed,
  }: GhostIntelligenceUpdateParams) {
    const bestDirection = findShortestPathDirection(
      { x: ghostPosition.x, y: ghostPosition.y },
      { x: playerPosition.x, y: playerPosition.y },
      maze,
    );

    if (!bestDirection) {
      console.error("A ghost chaser can't find path, is it stuck ?");
      return;
    }

    ghostBody.setVelocity(
      bestDirection.x * ghostSpeed,
      bestDirection.y * ghostSpeed,
    );
  }
}
