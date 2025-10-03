const FillInBlankGenerator = require('../generators/fillInBlankGenerator');
const FlashcardGenerator = require('../generators/flashcardGenerator');
const SpellingGenerator = require('../generators/spellingGenerator');

class ExerciseGenerator {
  constructor(aiClient, config) {
    this.fillInBlank = new FillInBlankGenerator(aiClient);
    this.flashcard = new FlashcardGenerator(aiClient);
    this.spelling = new SpellingGenerator();
    this.config = config;
  }

  async generateAll(extractedContent) {
    const { vocabulary, sentences, mistakes } = extractedContent;

    const exercises = {
      fillInBlank: await this.fillInBlank.generate(
        sentences,
        vocabulary,
        this.config.exercises.fillInBlank.count
      ),
      flashcards: await this.flashcard.generate(
        vocabulary,
        this.config.exercises.flashcards.count
      ),
      spelling: this.spelling.generate(
        vocabulary,
        mistakes,
        this.config.exercises.spelling.count
      )
    };

    return exercises;
  }
}

module.exports = ExerciseGenerator;
