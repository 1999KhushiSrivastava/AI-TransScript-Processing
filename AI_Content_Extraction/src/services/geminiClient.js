const { GoogleGenerativeAI } = require('@google/generative-ai');
const config = require('../config/config');

class GeminiAIClient {
  constructor() {
    if (!config.ai.apiKey) {
      throw new Error('GEMINI_API_KEY is not set in .env file');
    }

    this.genAI = new GoogleGenerativeAI(config.ai.apiKey);
    this.model = this.genAI.getGenerativeModel({ 
      model: config.ai.model,
      generationConfig: {
        temperature: config.ai.temperature,
        maxOutputTokens: config.ai.maxTokens,
      }
    });
    
    console.log(`✅ Gemini AI Client initialized with model: ${config.ai.model}`);
  }

  async complete(prompt) {
    try {
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      // Log for debugging (first 100 chars)
      console.log('Gemini response:', text.substring(0, 100) + '...');
      
      return text;
    } catch (error) {
      console.error('❌ Gemini API Error:', error.message);
      
      // Handle common errors
      if (error.message.includes('API_KEY_INVALID')) {
        throw new Error('Invalid Gemini API key. Please check your .env file.');
      }
      if (error.message.includes('RATE_LIMIT_EXCEEDED')) {
        throw new Error('Rate limit exceeded. Please wait a moment and try again.');
      }
      if (error.message.includes('SAFETY')) {
        console.warn('⚠️  Content filtered by safety settings, using fallback...');
        return '[]'; // Return empty array for safety-filtered content
      }
      
      throw error;
    }
  }

  // Helper method to extract JSON from Gemini responses
  extractJSON(text) {
    try {
      // Gemini sometimes wraps JSON in markdown code blocks
      const jsonMatch = text.match(/```json\s*([\s\S]*?)\s*```/) || 
                       text.match(/```\s*([\s\S]*?)\s*```/);
      
      if (jsonMatch) {
        return JSON.parse(jsonMatch[1]);
      }
      
      // Try parsing directly
      return JSON.parse(text);
    } catch (e) {
      console.error('Failed to parse JSON from Gemini response:', e.message);
      return null;
    }
  }

  // Improved completion with JSON parsing
  async completeJSON(prompt) {
    const response = await this.complete(prompt + '\n\nIMPORTANT: Return ONLY valid JSON, no markdown formatting.');
    return this.extractJSON(response);
  }
}

module.exports = GeminiAIClient;