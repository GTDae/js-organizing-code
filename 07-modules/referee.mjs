// A second file that imports the same scoreboard, to show it is shared.
import scoreboard from "./scoreboard.mjs";

export function awardPoint(player) {
  scoreboard.record(player);
}
