const fs = require('fs');
const path = require('path');

class CSVExporter {
  export(exercises, lessonId, outputDir) {
    const timestamp = new Date().toISOString().split('T')[0];
    
    this.exportFillInBlank(
      exercises.fillInBlank,
      path.join(outputDir, `lesson${lessonId}_fillinblank_${timestamp}.csv`)
    );
    
    this.exportFlashcards(
      exercises.flashcards,
      path.join(outputDir, `lesson${lessonId}_flashcards_${timestamp}.csv`)
    );
    
    this.exportSpelling(
      exercises.spelling,
      path.join(outputDir, `lesson${lessonId}_spelling_${timestamp}.csv`)
    );
  }

  exportFillInBlank(exercises, filepath) {
    const headers = 'Sentence,Answer,Distractor1,Distractor2,Distractor3,Hint\n';
    const rows = exercises.map(ex => 
      `"${ex.sentence}","${ex.answer}","${ex.distractors[0]}","${ex.distractors[1]}","${ex.distractors[2]}","${ex.hint}"`
    ).join('\n');
    
    fs.writeFileSync(filepath, headers + rows);
  }

  exportFlashcards(cards, filepath) {
    const headers = 'Word,Translation,Example,Notes\n';
    const rows = cards.map(card => 
      `"${card.word}","${card.translation}","${card.example}","${card.notes}"`
    ).join('\n');
    
    fs.writeFileSync(filepath, headers + rows);
  }

  exportSpelling(exercises, filepath) {
    const headers = 'Word,Sample Sentence,Difficulty\n';
    const rows = exercises.map(ex => 
      `"${ex.word}","${ex.sampleSentence}","${ex.difficulty}"`
    ).join('\n');
    
    fs.writeFileSync(filepath, headers + rows);
  }
}

module.exports = CSVExporter;
