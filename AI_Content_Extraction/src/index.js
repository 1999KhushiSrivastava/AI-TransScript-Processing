const fs = require('fs');
const path = require('path');
const config = require('./config/config');
const GeminiAIClient = require('./services/geminiClient');
const TranscriptParser = require('./services/transcriptParser');
const ContentExtractor = require('./services/contentExtractor');
const MistakeDetector = require('./services/mistakeDetector');
const ExerciseGenerator = require('./services/exerciseGenerator');
const Deduplicator = require('./utils/deduplicator');
const Validator = require('./utils/validator');
const CSVExporter = require('./utils/csvExporter');

class ContentExtractionPipeline {
  constructor() {
    this.aiClient = new GeminiAIClient();
    this.parser = new TranscriptParser();
    this.extractor = new ContentExtractor(this.aiClient);
    this.mistakeDetector = new MistakeDetector(this.aiClient);
    this.exerciseGenerator = new ExerciseGenerator(this.aiClient, config);
    this.deduplicator = new Deduplicator();
    this.validator = new Validator();
    this.exporter = new CSVExporter();
  }

  async processLesson(transcriptPath, lessonId) {
    console.log(`\n${'='.repeat(50)}`);
    console.log(`📚 Processing Lesson ${lessonId}`);
    console.log(`${'='.repeat(50)}`);

    try {
      // 1. Parse transcript
      console.log('📖 Parsing transcript...');
      const raw = fs.readFileSync(transcriptPath, 'utf-8');
      const parsed = this.parser.parse(raw);
      console.log(`   Found ${parsed.studentUtterances.length} student utterances`);

      // 2. Extract content
      console.log('🔍 Extracting vocabulary...');
      const vocabulary = await this.extractor.extractVocabulary(parsed);
      console.log(`   Extracted ${vocabulary.length} vocabulary items`);

      console.log('📝 Extracting useful sentences...');
      const sentences = await this.extractor.extractUsefulSentences(parsed);
      console.log(`   Extracted ${sentences.length} sentences`);

      console.log('🔎 Detecting mistakes...');
      const mistakes = await this.mistakeDetector.detectMistakes(
        parsed.studentUtterances
      );
      console.log(`   Found ${mistakes.length} mistakes`);

      // 3. Remove duplicates
      const uniqueVocab = this.deduplicator.removeDuplicates(vocabulary);

      // 4. Generate exercises
      console.log('🎯 Generating exercises...');
      const exercises = await this.exerciseGenerator.generateAll({
        vocabulary: uniqueVocab,
        sentences,
        mistakes
      });
      console.log(`   ✓ ${exercises.fillInBlank.length} fill-in-blank`);
      console.log(`   ✓ ${exercises.flashcards.length} flashcards`);
      console.log(`   ✓ ${exercises.spelling.length} spelling exercises`);

      // 5. Validate
      const validation = this.validator.validate(exercises, config);
      if (validation.valid) {
        console.log('✅ Validation: PASSED');
      } else {
        console.log('⚠️  Validation warnings:', validation.warnings);
      }

      // 6. Export
      console.log('💾 Exporting to CSV...');
      this.exporter.export(exercises, lessonId, config.output.directory);
      console.log('✅ Export complete!');

      return {
        lessonId,
        exercises,
        validation,
        stats: {
          vocabulary: uniqueVocab.length,
          sentences: sentences.length,
          mistakes: mistakes.length
        }
      };
    } catch (error) {
      console.error(`❌ Error processing lesson ${lessonId}:`, error.message);
      throw error;
    }
  }

  async processAll(transcriptDir) {
    console.log('\n🚀 Starting AI Content Extraction Pipeline');
    console.log(`Using Google Gemini model: ${config.ai.model}\n`);

    // Create output directory if it doesn't exist
    if (!fs.existsSync(config.output.directory)) {
      fs.mkdirSync(config.output.directory, { recursive: true });
    }

    const files = fs.readdirSync(transcriptDir)
      .filter(f => f.endsWith('.txt'))
      .sort();

    if (files.length === 0) {
      console.error('❌ No transcript files found in', transcriptDir);
      return [];
    }

    console.log(`📁 Found ${files.length} transcript files\n`);

    const results = [];
    
    for (let i = 0; i < files.length; i++) {
      try {
        const result = await this.processLesson(
          path.join(transcriptDir, files[i]),
          i + 1
        );
        results.push(result);
        
        // Small delay to avoid rate limiting
        if (i < files.length - 1) {
          console.log('\n⏳ Waiting 2 seconds before next lesson...\n');
          await new Promise(resolve => setTimeout(resolve, 2000));
        }
      } catch (error) {
        console.error(`Skipping lesson ${i + 1} due to error`);
      }
    }

    this.generateReport(results);
    return results;
  }

  generateReport(results) {
    const report = {
      timestamp: new Date().toISOString(),
      model: config.ai.model,
      provider: 'Google Gemini',
      totalLessons: results.length,
      summary: results.map(r => ({
        lesson: r.lessonId,
        stats: r.stats,
        validationStatus: r.validation.valid ? 'PASS' : 'FAIL',
        totalExercises: r.exercises.fillInBlank.length + 
                       r.exercises.flashcards.length + 
                       r.exercises.spelling.length
      })),
      methodology: {
        itemSelection: 'Gemini AI analyzes transcripts for frequency, context relevance, and learning value',
        distractorGeneration: 'Gemini generates semantically similar but contextually incorrect options',
        mistakeIdentification: 'AI-powered analysis of student utterances with pattern matching fallback',
        deduplication: 'Hash-based tracking with case-insensitive comparison',
        qualityChecks: [
          'Typo detection in correct answers',
          'Duplicate checking across exercises',
          'Distractor validation (not equal to answer)',
          'Quantity verification (8-12 items per lesson)',
          'JSON parsing validation with fallbacks'
        ]
      }
    };

    const reportPath = path.join(config.output.directory, 'report.json');
    fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));
    
    console.log('\n' + '='.repeat(50));
    console.log('📊 FINAL REPORT');
    console.log('='.repeat(50));
    console.log(JSON.stringify(report, null, 2));
    console.log('\n✅ All done! Check the output folder for CSV files.');
  }
}

// Main execution
async function main() {
  try {
    const pipeline = new ContentExtractionPipeline();
    await pipeline.processAll('./transcripts');
  } catch (error) {
    console.error('\n❌ Fatal error:', error.message);
    process.exit(1);
  }
}

// Run if this is the main module
if (require.main === module) {
  main().catch(console.error);
}

module.exports = { ContentExtractionPipeline, GeminiAIClient };

//