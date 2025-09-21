import { Difficulty } from "../../domain/Difficulty";
import type { GhostIntelligence } from "../../domain/GhostIntelligence";
import { exhaustiveCheck } from "../exhaustiveCheck";

import { GhostIntelligenceAmbusher } from "./GhostIntelligenceAmbusher";
import { GhostIntelligenceChaser } from "./GhostIntelligenceChaser";
import { GhostIntelligencePatrol } from "./GhostIntelligencePatrol";
import { GhostIntelligenceRandom } from "./GhostIntelligenceRandom";

export function createGhostIntelligenceSetByDifficulty(
  difficulty: Difficulty,
): GhostIntelligence[] {
  switch (difficulty) {
    case Difficulty.Easy:
      return [new GhostIntelligenceRandom(), new GhostIntelligencePatrol()];

    case Difficulty.Normal:
      return [new GhostIntelligencePatrol(), new GhostIntelligenceChaser()];

    case Difficulty.Hard:
      return [new GhostIntelligenceChaser(), new GhostIntelligenceAmbusher()];

    default:
      exhaustiveCheck(
        difficulty,
        "Missing case in createGhostIntelligenceSetByDifficulty",
      );
  }
}
