const { FillInBlankExercise } = require('../models/schemas');

class FillInBlankGenerator {
  constructor(aiClient) {
    this.aiClient = aiClient;
  }

  async generate(sentences, vocabulary, count = 3) {
    const exercises = [];
    
    for (let i = 0; i < Math.min(count, sentences.length); i++) {
      const sentence = sentences[i];
      const exercise = await this.createExercise(sentence, vocabulary);
      if (exercise) exercises.push(exercise);
    }
    
    return exercises;
  }

  async createExercise(sentence, vocabulary) {
    const words = sentence.split(' ').filter(w => w.length > 3);
    if (words.length === 0) return null;
    
    const targetWord = words[Math.floor(Math.random() * words.length)];
    const blankedSentence = sentence.replace(
      new RegExp(`\\b${targetWord}\\b`, 'i'),
      '______'
    );

    const distractors = await this.generateDistractors(targetWord, sentence, vocabulary);

    return new FillInBlankExercise(
      blankedSentence,
      targetWord,
      distractors,
      `Hint: starts with "${targetWord[0]}"`
    );
  }

  async generateDistractors(target, context, vocabulary, count = 3) {
    const prompt = `Generate ${count} realistic but incorrect alternatives for the word "${target}" in this sentence: "${context}"

Requirements:
- Same part of speech as "${target}"
- Grammatically correct in the sentence
- Clearly wrong but plausible
- Beginner-intermediate level

Return ONLY a JSON array (no markdown):
["distractor1", "distractor2", "distractor3"]`;

    try {
      const data = await this.aiClient.completeJSON(prompt);
      
      if (!data || !Array.isArray(data) || data.length === 0) {
        return this.fallbackDistractors(target, vocabulary, count);
      }
      
      return data.slice(0, count);
    } catch {
      return this.fallbackDistractors(target, vocabulary, count);
    }
  }

  fallbackDistractors(target, vocabulary, count) {
    const vocabWords = vocabulary
      .map(v => v.word)
      .filter(w => w !== target && w.length > 2);
    
    if (vocabWords.length < count) {
      const commonWords = ['morning', 'evening', 'today', 'yesterday', 'always', 'never', 'often'];
      vocabWords.push(...commonWords.filter(w => w !== target));
    }
    
    return vocabWords.slice(0, count);
  }

  generateHint(word) {
    return `First letter: ${word[0]}`;
  }
}

module.exports = FillInBlankGenerator;
