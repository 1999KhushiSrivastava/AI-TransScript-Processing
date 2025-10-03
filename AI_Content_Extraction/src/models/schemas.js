class Vocabulary {
  constructor(word, context, frequency = 1) {
    this.word = word;
    this.context = context;
    this.frequency = frequency;
    this.difficulty = null;
  }
}

class Mistake {
  constructor(incorrect, correct, type, context) {
    this.incorrect = incorrect;
    this.correct = correct;
    this.type = type; // 'grammar', 'vocabulary', 'spelling'
    this.context = context;
  }
}

class FillInBlankExercise {
  constructor(sentence, answer, distractors, hint = null) {
    this.sentence = sentence;
    this.answer = answer;
    this.distractors = distractors;
    this.hint = hint;
  }
}

class Flashcard {
  constructor(word, translation, example, notes = '') {
    this.word = word;
    this.translation = translation;
    this.example = example;
    this.notes = notes;
  }
}

class SpellingExercise {
  constructor(word, sampleSentence, difficulty) {
    this.word = word;
    this.sampleSentence = sampleSentence;
    this.difficulty = difficulty;
  }
}

module.exports = {
  Vocabulary,
  Mistake,
  FillInBlankExercise,
  Flashcard,
  SpellingExercise
};