// A default export. One per file, and the importer picks the name.
// A module's code runs once, the first time it is imported, however many
// files import it. So this object is shared by all of them, which gives
// the same "only one of it" as the module pattern in file 05.

const scores = {};

const scoreboard = {
  record(player) {
    scores[player] = (scores[player] ?? 0) + 1;
  },
  get(player) {
    return scores[player] ?? 0;
  },
};

export default scoreboard;
