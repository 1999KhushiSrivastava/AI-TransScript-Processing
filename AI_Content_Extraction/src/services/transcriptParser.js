class TranscriptParser {
  constructor() {
    this.speakerPatterns = [
      /^(Teacher|Student|Instructor|Learner):\s*/gim,
      /^\[([^\]]+)\]:\s*/gm
    ];
  }

  parse(rawTranscript) {
    const lines = rawTranscript.split('\n').filter(l => l.trim());
    const parsed = {
      studentUtterances: [],
      teacherUtterances: [],
      interactions: [],
      metadata: {
        totalLines: lines.length,
        timestamp: new Date().toISOString()
      }
    };

    lines.forEach(line => {
      const cleaned = line.trim();
      if (this.isStudentLine(cleaned)) {
        const text = this.extractText(cleaned);
        parsed.studentUtterances.push(text);
        parsed.interactions.push({ speaker: 'student', text });
      } else if (this.isTeacherLine(cleaned)) {
        const text = this.extractText(cleaned);
        parsed.teacherUtterances.push(text);
        parsed.interactions.push({ speaker: 'teacher', text });
      }
    });

    return parsed;
  }

  isStudentLine(line) {
    return /^(Student|Learner|S):/i.test(line) || 
           /^\[Student\]/i.test(line);
  }

  isTeacherLine(line) {
    return /^(Teacher|Instructor|T):/i.test(line) || 
           /^\[Teacher\]/i.test(line);
  }

  extractText(line) {
    return line.replace(/^[^:]+:\s*/, '')
               .replace(/^\[[^\]]+\]\s*/, '')
               .trim();
  }
}

module.exports = TranscriptParser;