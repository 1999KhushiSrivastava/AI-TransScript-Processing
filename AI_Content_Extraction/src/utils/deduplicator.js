class Deduplicator {
  constructor() {
    this.seen = new Set();
  }

  removeDuplicates(items, keyFn = item => item.word) {
    this.seen.clear();
    return items.filter(item => {
      const key = keyFn(item).toLowerCase();
      if (this.seen.has(key)) return false;
      this.seen.add(key);
      return true;
    });
  }

  findConflicts(exercises) {
    const conflicts = [];
    const answers = new Map();

    exercises.forEach((ex, idx) => {
      const key = ex.answer?.toLowerCase();
      if (answers.has(key)) {
        conflicts.push({
          index1: answers.get(key),
          index2: idx,
          word: ex.answer
        });
      } else {
        answers.set(key, idx);
      }
    });

    return conflicts;
  }
}

module.exports = Deduplicator;