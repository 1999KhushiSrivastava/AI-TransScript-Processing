const { SpellingExercise } = require('../models/schemas');

class SpellingGenerator {
  constructor() {
    this.minLength = 4;
  }

  generate(vocabulary, mistakes, count = 3) {
    const candidates = this.selectCandidates(vocabulary, mistakes);
    return candidates.slice(0, count).map(item => 
      new SpellingExercise(
        item.word,
        item.context,
        this.assessDifficulty(item.word)
      )
    );
  }

  selectCandidates(vocabulary, mistakes) {
    const misspelledWords = mistakes
      .filter(m => m.type === 'spelling')
      .map(m => ({ word: m.correct, context: m.context }));

    const trickyWords = vocabulary
      .filter(v => this.isTrickyToSpell(v.word))
      .map(v => ({ word: v.word, context: v.context }));

    return [...misspelledWords, ...trickyWords];
  }

  isTrickyToSpell(word) {
    if (word.length < this.minLength) return false;
    
    const trickyPatterns = [
      /ie|ei/i,           // receive, believe
      /ough/i,            // though, through
      /ph/i,              // phone
      /[aeiou]{2,}/i,     // double vowels
      /tion|sion/i        // endings
    ];

    return trickyPatterns.some(pattern => pattern.test(word));
  }

  assessDifficulty(word) {
    if (word.length <= 5) return 'easy';
    if (word.length <= 8) return 'medium';
    return 'hard';
  }
}

module.exports = SpellingGenerator;

