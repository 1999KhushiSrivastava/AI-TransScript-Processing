const { Mistake } = require('../models/schemas');

class MistakeDetector {
  constructor(aiClient) {
    this.aiClient = aiClient;
  }

  async detectMistakes(studentUtterances) {
    if (!studentUtterances || studentUtterances.length === 0) {
      return [];
    }

    const utterancesText = studentUtterances.slice(0, 10).join('\n');
    
    const prompt = `Analyze these English student sentences and identify grammar, vocabulary, or spelling mistakes.

Student sentences:
${utterancesText}

For each mistake found, return ONLY a JSON array (no markdown):
[
  {
    "incorrect": "I brush my tooths",
    "correct": "I brush my teeth",
    "type": "vocabulary",
    "context": "I brush my tooths and take shower"
  }
]

If no mistakes found, return: []`;

    try {
      const data = await this.aiClient.completeJSON(prompt);
      
      if (!data || !Array.isArray(data)) {
        return this.fallbackMistakes(studentUtterances);
      }
      
      return data.map(m => new Mistake(
        m.incorrect || '',
        m.correct || '',
        m.type || 'grammar',
        m.context || ''
      )).filter(m => m.incorrect.length > 0);
    } catch (e) {
      console.error('Failed to detect mistakes:', e.message);
      return this.fallbackMistakes(studentUtterances);
    }
  }

  fallbackMistakes(utterances) {
    // Simple pattern-based mistake detection
    const mistakes = [];
    const commonErrors = {
      'tooths': 'teeth',
      'childs': 'children',
      'mouses': 'mice',
      'I am go': 'I go',
      'I am like': 'I like'
    };

    utterances.forEach(utterance => {
      Object.entries(commonErrors).forEach(([wrong, right]) => {
        if (utterance.toLowerCase().includes(wrong)) {
          mistakes.push(new Mistake(wrong, right, 'vocabulary', utterance));
        }
      });
    });

    return mistakes;
  }

  categorizeMistakes(mistakes) {
    return {
      grammar: mistakes.filter(m => m.type === 'grammar'),
      vocabulary: mistakes.filter(m => m.type === 'vocabulary'),
      spelling: mistakes.filter(m => m.type === 'spelling')
    };
  }
}

module.exports = MistakeDetector;