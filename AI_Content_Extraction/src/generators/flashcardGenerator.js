const { Flashcard } = require('../models/schemas');

class FlashcardGenerator {
  constructor(aiClient) {
    this.aiClient = aiClient;
  }

  async generate(vocabulary, count = 4) {
    const selected = vocabulary.slice(0, count);
    const flashcards = [];

    for (const vocab of selected) {
      const card = await this.createFlashcard(vocab);
      if (card) flashcards.push(card);
    }

    return flashcards;
  }

  async createFlashcard(vocab) {
    const prompt = `Create a flashcard for learning the English word/phrase: "${vocab.word}"

Context sentence: ${vocab.context}

Return ONLY a JSON object (no markdown):
{
  "translation": "simple definition in 5-10 words",
  "example": "example sentence using the word",
  "note": "optional usage tip"
}`;

    try {
      const data = await this.aiClient.completeJSON(prompt);
      
      if (!data || !data.translation) {
        return this.fallbackFlashcard(vocab);
      }
      
      return new Flashcard(
        vocab.word,
        data.translation,
        data.example || vocab.context,
        data.note || ''
      );
    } catch {
      return this.fallbackFlashcard(vocab);
    }
  }

  fallbackFlashcard(vocab) {
    return new Flashcard(
      vocab.word,
      `Meaning: ${vocab.word}`,
      vocab.context,
      'Practice using this word daily'
    );
  }
}

module.exports = FlashcardGenerator;
