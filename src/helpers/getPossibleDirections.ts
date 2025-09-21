import { DIRECTIONS } from "../constants/directions";

export function getPossibleDirections(
  position: Phaser.Math.Vector2,
  maze: number[][],
): Phaser.Math.Vector2[] {
  return DIRECTIONS.filter((direction) => {
    const nextPosition = new Phaser.Math.Vector2(
      position.x + direction.x,
      position.y + direction.y,
    );

    return (
      nextPosition.x >= 0 &&
      nextPosition.y >= 0 &&
      nextPosition.y < maze.length &&
      nextPosition.x < maze[0].length &&
      maze[nextPosition.y][nextPosition.x] === 0
    );
  });
}
