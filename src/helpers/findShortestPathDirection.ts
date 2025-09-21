import { DIRECTIONS } from "../constants/directions";

export function findShortestPathDirection(
  start: { x: number; y: number },
  target: { x: number; y: number },
  maze: number[][],
): Phaser.Math.Vector2 | null {
  const queue: {
    pos: { x: number; y: number };
    path: Phaser.Math.Vector2[];
  }[] = [{ pos: start, path: [] }];
  const visited = new Set<string>();

  while (queue.length > 0) {
    const current = queue.shift();

    if (!current) {
      break;
    }

    const { pos, path } = current;
    const posKey = `${pos.x},${pos.y}`;

    if (pos.x === target.x && pos.y === target.y) {
      return path[0];
    }

    if (visited.has(posKey)) {
      continue;
    }

    visited.add(posKey);

    for (const dir of DIRECTIONS) {
      const nextX = pos.x + dir.x;
      const nextY = pos.y + dir.y;

      if (maze[nextY] && maze[nextY][nextX] === 0) {
        const newPath = [...path, dir];
        queue.push({ pos: { x: nextX, y: nextY }, path: newPath });
      }
    }
  }

  return null;
}
