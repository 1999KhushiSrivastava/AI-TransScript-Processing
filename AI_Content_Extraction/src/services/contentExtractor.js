const { Vocabulary } = require('../models/schemas');

class ContentExtractor {
  constructor(aiClient) {
    this.aiClient = aiClient;
    this.stopWords = new Set(['the', 'a', 'an', 'is', 'are', 'was', 'were']);
  }

  async extractVocabulary(parsedTranscript) {
    const prompt = `Analyze this English lesson transcript and extract 5-8 key vocabulary words/phrases that a beginner-intermediate student should learn.

Transcript interactions:
${JSON.stringify(parsedTranscript.interactions.slice(0, 20))}

Return ONLY a JSON array with this exact format (no markdown, no code blocks):
[
  {"word": "daily routine", "context": "I follow my daily routine every morning", "difficulty": "beginner"},
  {"word": "wake up", "context": "I wake up at 7 o'clock", "difficulty": "beginner"}
]`;

    try {
      const data = await this.aiClient.completeJSON(prompt);
      
      if (!data || !Array.isArray(data)) {
        console.warn('Invalid vocabulary response, using fallback');
        return this.fallbackVocabulary(parsedTranscript);
      }
      
      return data.map(item => new Vocabulary(
        item.word || '',
        item.context || '',
        1
      )).filter(v => v.word.length > 0);
    } catch (e) {
      console.error('Failed to extract vocabulary:', e.message);
      return this.fallbackVocabulary(parsedTranscript);
    }
  }

  async extractUsefulSentences(parsedTranscript) {
    const teacherText = parsedTranscript.teacherUtterances.slice(0, 15).join('\n');
    
    const prompt = `Extract 5-7 useful practice sentences from this English lesson that demonstrate proper grammar.

Teacher's sentences:
${teacherText}

Return ONLY a JSON array of strings (no markdown):
["I wake up at 7 o'clock.", "She brushes her teeth every morning."]`;

    try {
      const data = await this.aiClient.completeJSON(prompt);
      
      if (!data || !Array.isArray(data)) {
        return this.fallbackSentences(parsedTranscript);
      }
      
      return data.filter(s => typeof s === 'string' && s.length > 10);
    } catch (e) {
      console.error('Failed to extract sentences:', e.message);
      return this.fallbackSentences(parsedTranscript);
    }
  }

  // Fallback methods when AI fails
  fallbackVocabulary(parsed) {
    const words = parsed.teacherUtterances
      .join(' ')
      .split(/\s+/)
      .filter(w => w.length > 4 && !this.stopWords.has(w.toLowerCase()))
      .slice(0, 5);
    
    return words.map(word => new Vocabulary(
      word,
      `Example with ${word}`,
      1
    ));
  }

  fallbackSentences(parsed) {
    return parsed.teacherUtterances
      .filter(s => s.length > 20 && s.length < 100)
      .slice(0, 5);
  }
}

module.exports = ContentExtractor;