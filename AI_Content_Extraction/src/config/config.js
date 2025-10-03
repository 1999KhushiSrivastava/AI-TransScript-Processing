require('dotenv').config();

const config = {
  // AI/LLM Configuration for Google Gemini
  ai: {
    provider: process.env.AI_PROVIDER || 'gemini',
    apiKey: process.env.GEMINI_API_KEY,
    model: 'gemini-1.5-flash', // Fast and free! Or use 'gemini-1.5-pro' for better quality
    temperature: 0.7,
    maxTokens: 2000
  },
  
  // Exercise generation settings
  exercises: {
    fillInBlank: {
      count: 3,
      distractorsPerQuestion: 3,
      difficultyLevel: 'beginner-intermediate'
    },
    flashcards: {
      count: 4,
      includeExamples: true
    },
    spelling: {
      count: 3,
      minWordLength: 4
    }
  },
  
  // Quality thresholds
  quality: {
    minItemsPerLesson: 8,
    maxItemsPerLesson: 12,
    minDistractorDifficulty: 0.3,
    maxDistractorDifficulty: 0.8
  },
  
  // Output settings
  output: {
    format: 'csv',
    directory: './output',
    includeTimestamp: true
  }
};

module.exports = config;