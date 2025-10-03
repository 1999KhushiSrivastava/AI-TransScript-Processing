class Validator {
  validate(exercises, config) {
    const results = {
      valid: true,
      errors: [],
      warnings: []
    };

    this.checkQuantity(exercises, results, config);
    this.checkTypos(exercises, results);
    this.checkDuplicates(exercises, results);
    this.checkDistractors(exercises, results);

    results.valid = results.errors.length === 0;
    return results;
  }

  checkQuantity(exercises, results, config) {
    const total = exercises.fillInBlank.length + 
                  exercises.flashcards.length + 
                  exercises.spelling.length;

    if (total < config.quality.minItemsPerLesson) {
      results.warnings.push(
        `Only ${total} items generated (min: ${config.quality.minItemsPerLesson})`
      );
    }
    if (total > config.quality.maxItemsPerLesson) {
      results.warnings.push(
        `${total} items exceed maximum (${config.quality.maxItemsPerLesson})`
      );
    }
  }

  checkTypos(exercises, results) {
    const allText = JSON.stringify(exercises);
    const commonTypos = ['teh', 'adn', 'recieve', 'occured'];
    
    commonTypos.forEach(typo => {
      if (allText.toLowerCase().includes(typo)) {
        results.errors.push(`Potential typo found: "${typo}"`);
      }
    });
  }

  checkDuplicates(exercises, results) {
    const seen = new Set();
    exercises.fillInBlank.forEach(ex => {
      if (seen.has(ex.answer.toLowerCase())) {
        results.warnings.push(`Duplicate answer: "${ex.answer}"`);
      }
      seen.add(ex.answer.toLowerCase());
    });
  }

  checkDistractors(exercises, results) {
    exercises.fillInBlank.forEach(ex => {
      if (ex.distractors.includes(ex.answer)) {
        results.errors.push(
          `Answer "${ex.answer}" appears in distractors`
        );
      }
      if (ex.distractors.length < 3) {
        results.warnings.push(
          `Only ${ex.distractors.length} distractors for "${ex.answer}"`
        );
      }
    });
  }
}

module.exports = Validator;
