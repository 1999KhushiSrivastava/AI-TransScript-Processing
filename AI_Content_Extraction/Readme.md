# 🎓 AI Content Extraction & Exercise Generation

Automatically transform English lesson transcripts into structured learning exercises using Google Gemini AI.

## 📋 Table of Contents

- [Features](#features)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Usage](#usage)
- [Input Format](#input-format)
- [Output](#output)
- [Project Structure](#project-structure)
- [How It Works](#how-it-works)
- [Troubleshooting](#troubleshooting)
- [Cost & Limits](#cost--limits)
- [License](#license)

---

## ✨ Features

### Automated Content Extraction
- **Vocabulary Detection**: Identifies key words and phrases from lessons
- **Mistake Analysis**: Finds grammar, spelling, and vocabulary errors
- **Sentence Mining**: Extracts useful practice sentences

### Exercise Generation
- **Fill-in-the-Blank**: Creates sentences with missing words and realistic distractors
- **Flashcards**: Generates word/phrase cards with definitions and examples
- **Spelling Practice**: Identifies tricky words with sample sentences

### Quality Assurance
- ✅ Duplicate removal
- ✅ Typo detection in answers
- ✅ Distractor validation
- ✅ Automatic difficulty assessment
- ✅ Comprehensive validation reports

---

## 🛠️ Prerequisites

- **Node.js** v16 or higher ([Download](https://nodejs.org/))
- **npm** (comes with Node.js)
- **Google Gemini API Key** (Free tier available)

---

## 📦 Installation

### Step 1: Clone or Download Project

```bash
# Create project directory
mkdir ai-content-extraction
cd ai-content-extraction
```

### Step 2: Initialize Project

```bash
# Initialize npm
npm init -y

# Install dependencies
npm install @google/generative-ai dotenv
```

### Step 3: Get Google Gemini API Key

1. Visit: https://makersuite.google.com/app/apikey
2. Sign in with your Google account
3. Click **"Create API Key"**
4. Copy the generated key (starts with `AIzaSy...`)

### Step 4: Create Project Structure

```bash
# Create necessary directories
mkdir -p src/{config,services,generators,utils,models}
mkdir transcripts output

# Your structure should look like:
# ai-content-extraction/
# ├── src/
# │   ├── config/
# │   ├── services/
# │   ├── generators/
# │   ├── utils/
# │   └── models/
# ├── transcripts/
# ├── output/
# └── .env
```

### Step 5: Copy Source Files

Copy all the provided source files into their respective directories (see [Project Structure](#project-structure)).

---

## ⚙️ Configuration

### Create `.env` File

Create a `.env` file in the project root:

```bash
# .env
GEMINI_API_KEY=AIzaSyC_your_actual_api_key_here
AI_PROVIDER=gemini
```

**Important**: Never commit `.env` to version control!

### Create `.gitignore`

```bash
# .gitignore
.env
node_modules/
output/
.DS_Store
```

### Adjust Settings (Optional)

Edit `src/config/config.js` to customize:

```javascript
// Model selection
model: 'gemini-1.5-flash'  // Fast & free
// or
model: 'gemini-1.5-pro'    // Better quality

// Exercise counts
exercises: {
  fillInBlank: { count: 3 },
  flashcards: { count: 4 },
  spelling: { count: 3 }
}
```

---

## 🚀 Usage

### Test API Connection

First, verify your API key works:

```bash
node test-gemini.js
```

Expected output:
```
🔑 Testing API key...
✅ Success: API works!
```

### Prepare Transcripts

Place your lesson transcript files in the `transcripts/` folder:

```
transcripts/
├── lesson1.txt
├── lesson2.txt
├── lesson3.txt
├── lesson4.txt
└── lesson5.txt
```

### Run the Pipeline

```bash
node src/index.js
```

### Watch the Process

You'll see progress for each lesson:

```
🚀 Starting AI Content Extraction Pipeline
Using Google Gemini model: gemini-1.5-flash

📁 Found 5 transcript files

==================================================
📚 Processing Lesson 1
==================================================
📖 Parsing transcript...
   Found 12 student utterances
🔍 Extracting vocabulary...
   Extracted 6 vocabulary items
📝 Extracting useful sentences...
   Extracted 7 sentences
🔎 Detecting mistakes...
   Found 3 mistakes
🎯 Generating exercises...
   ✓ 3 fill-in-blank
   ✓ 4 flashcards
   ✓ 3 spelling exercises
✅ Validation: PASSED
💾 Exporting to CSV...
✅ Export complete!
```

---

## 📝 Input Format

### Transcript File Format

Transcripts should be plain text files (`.txt`) with speaker labels:

```
Teacher: Hello! Today we're learning about daily routines.
Student: Hello teacher. I am happy to learning.
Teacher: Great! But we say "happy to learn", not "happy to learning".
Student: Oh, I see. I am happy to learn.
Teacher: What time do you wake up?
Student: I wake up at 7 o'clock in morning.
Teacher: Good! But say "in THE morning".
```

**Supported Speaker Labels:**
- `Teacher:` or `Instructor:` or `T:`
- `Student:` or `Learner:` or `S:`
- `[Teacher]` or `[Student]`

**Tips:**
- One utterance per line
- Clear speaker labels
- Natural conversation flow
- Mix of correct and incorrect student responses

---

## 📤 Output

### Generated Files

For each lesson, the system generates 3 CSV files:

```
output/
├── lesson1_fillinblank_2025-10-03.csv
├── lesson1_flashcards_2025-10-03.csv
├── lesson1_spelling_2025-10-03.csv
├── lesson2_fillinblank_2025-10-03.csv
├── lesson2_flashcards_2025-10-03.csv
├── lesson2_spelling_2025-10-03.csv
└── report.json
```

### CSV File Formats

#### 1. Fill-in-the-Blank (`*_fillinblank_*.csv`)

| Sentence | Answer | Distractor1 | Distractor2 | Distractor3 | Hint |
|----------|--------|-------------|-------------|-------------|------|
| I wake up at 7 o'clock in the ______. | morning | evening | afternoon | night | First letter: m |

#### 2. Flashcards (`*_flashcards_*.csv`)

| Word | Translation | Example | Notes |
|------|-------------|---------|-------|
| daily routine | regular activities done every day | I follow my daily routine every morning | Used for habitual actions |

#### 3. Spelling (`*_spelling_*.csv`)

| Word | Sample Sentence | Difficulty |
|------|-----------------|------------|
| routine | I have a morning routine | medium |
| receive | I receive emails daily | hard |

### Report File (`report.json`)

Contains comprehensive analysis:

```json
{
  "timestamp": "2025-10-03T10:30:00.000Z",
  "model": "gemini-1.5-flash",
  "provider": "Google Gemini",
  "totalLessons": 5,
  "summary": [
    {
      "lesson": 1,
      "stats": {
        "vocabulary": 6,
        "sentences": 7,
        "mistakes": 3
      },
      "validationStatus": "PASS",
      "totalExercises": 10
    }
  ],
  "methodology": {
    "itemSelection": "...",
    "distractorGeneration": "...",
    "mistakeIdentification": "...",
    "deduplication": "...",
    "qualityChecks": [...]
  }
}
```

---

## 📁 Project Structure

```
ai-content-extraction/
├── .env                           # API key (DO NOT COMMIT)
├── .gitignore                     # Git ignore rules
├── package.json                   # Dependencies
├── test-gemini.js                 # API test script
├── README.md                      # This file
│
├── src/
│   ├── index.js                   # Main entry point
│   │
│   ├── config/
│   │   └── config.js              # Configuration settings
│   │
│   ├── services/
│   │   ├── geminiClient.js        # Google Gemini AI client
│   │   ├── transcriptParser.js    # Parse raw transcripts
│   │   ├── contentExtractor.js    # Extract vocabulary & sentences
│   │   ├── mistakeDetector.js     # Identify student mistakes
│   │   └── exerciseGenerator.js   # Orchestrate exercise creation
│   │
│   ├── generators/
│   │   ├── fillInBlankGenerator.js   # Fill-in-blank exercises
│   │   ├── flashcardGenerator.js     # Flashcard generation
│   │   └── spellingGenerator.js      # Spelling exercises
│   │
│   ├── utils/
│   │   ├── csvExporter.js         # Export to CSV
│   │   ├── validator.js           # Quality checks
│   │   └── deduplicator.js        # Remove duplicates
│   │
│   └── models/
│       └── schemas.js             # Data structures
│
├── transcripts/                   # Input: lesson transcripts
│   ├── lesson1.txt
│   ├── lesson2.txt
│   └── ...
│
└── output/                        # Output: generated exercises
    ├── lesson1_fillinblank_*.csv
    ├── lesson1_flashcards_*.csv
    ├── lesson1_spelling_*.csv
    └── report.json
```

---

## 🔧 How It Works

### Processing Pipeline

```
1. PARSE TRANSCRIPT
   ├─ Identify speaker roles (teacher/student)
   ├─ Separate utterances
   └─ Extract context

2. EXTRACT CONTENT
   ├─ Vocabulary: Key words/phrases (AI-powered)
   ├─ Sentences: Useful practice examples
   └─ Mistakes: Student errors with corrections

3. GENERATE EXERCISES
   ├─ Fill-in-Blank: Target word selection + distractors
   ├─ Flashcards: Definitions + examples
   └─ Spelling: Tricky words identification

4. QUALITY CONTROL
   ├─ Remove duplicates
   ├─ Validate answers
   ├─ Check distractor quality
   └─ Verify quantities (8-12 items/lesson)

5. EXPORT
   ├─ Generate CSV files
   └─ Create comprehensive report
```

### AI Prompting Strategy

The system uses carefully crafted prompts to ensure:
- **Consistent JSON output**: Structured data for easy parsing
- **Context awareness**: Lessons analyzed as a whole
- **Difficulty calibration**: Beginner-intermediate level
- **Realistic distractors**: Plausible but incorrect options
- **Fallback mechanisms**: Pattern-based extraction if AI fails

### Quality Checks

1. **Duplicate Prevention**: Hash-based tracking across all exercises
2. **Typo Detection**: Common misspellings checked in answers
3. **Distractor Validation**: Ensures distractors ≠ answers
4. **Quantity Verification**: 8-12 total items per lesson
5. **JSON Parsing**: Multiple parsing strategies with fallbacks

---

## 🐛 Troubleshooting

### ❌ "GEMINI_API_KEY not found"

**Solution:**
```bash
# Check .env file exists
ls -la .env

# Verify content
cat .env

# Should show:
GEMINI_API_KEY=AIzaSy...
```

### ❌ "Invalid API key"

**Solutions:**
1. Regenerate key at https://makersuite.google.com/app/apikey
2. Check for extra spaces in `.env`
3. Ensure key starts with `AIzaSy`

### ❌ "Rate limit exceeded"

**Solutions:**
- Free tier: 60 requests/minute
- Add delays between lessons (already implemented)
- Wait 1 minute and retry
- Upgrade to paid tier if needed

### ❌ "No transcript files found"

**Solution:**
```bash
# Check transcripts directory
ls transcripts/

# Ensure files end with .txt
# Add sample transcript:
echo "Teacher: Hello" > transcripts/lesson1.txt
```

### ❌ "Module not found"

**Solution:**
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### ⚠️ Empty or Invalid Output

**Common causes:**
1. Transcript format incorrect (check speaker labels)
2. Transcript too short (minimum 5-10 exchanges)
3. AI safety filters triggered (check report.json)

**Solutions:**
- Review transcript format in [Input Format](#input-format)
- Check console logs for specific errors
- Examine `output/report.json` for details

### 🔍 Debug Mode

Add logging to see detailed AI responses:

```javascript
// In src/services/geminiClient.js
async complete(prompt) {
  const text = response.text();
  console.log('FULL RESPONSE:', text); // Add this line
  return text;
}
```

---

## 💰 Cost & Limits

### Google Gemini Free Tier

| Feature | Limit |
|---------|-------|
| Requests per minute | 60 |
| Requests per day | 1,500 |
| Cost | **FREE** |

### Estimated Usage

- **Per lesson**: ~10-15 API calls
- **5 lessons**: ~50-75 calls (under 60/min limit)
- **Processing time**: ~2-3 minutes for 5 lessons
- **Total cost**: **$0.00** with free tier ✅

### Model Comparison

| Model | Speed | Quality | Cost | Best For |
|-------|-------|---------|------|----------|
| `gemini-1.5-flash` | ⚡ Fast | ⭐⭐⭐ Good | Free | This project |
| `gemini-1.5-pro` | 🐌 Slower | ⭐⭐⭐⭐⭐ Excellent | Paid | High quality needs |

**Recommendation**: Start with `gemini-1.5-flash` (free) for this project.

---

## 📊 Performance Tips

### Optimize Processing

1. **Batch Processing**: Process multiple lessons in one run
2. **Caching**: Save intermediate results to avoid reprocessing
3. **Parallel Processing**: Process independent lessons concurrently (advanced)

### Improve Quality

1. **Better Transcripts**: Clear speaker labels, natural dialogue
2. **Longer Lessons**: More content = better extraction
3. **Diverse Content**: Mix topics for varied vocabulary
4. **Review Output**: Manually check first few lessons, adjust config

### Cost Optimization

- Use `gemini-1.5-flash` model (free)
- Process during off-peak hours
- Implement local caching
- Validate inputs before processing

---

## 🤝 Contributing

Contributions welcome! Areas for improvement:

- [ ] Support for more languages
- [ ] Advanced exercise types (matching, ordering)
- [ ] Excel export format
- [ ] Web interface
- [ ] Batch processing optimization
- [ ] Multi-language flashcards

---

## 📄 License

MIT License - feel free to use for educational or commercial purposes.

---

## 🆘 Support

### Getting Help

1. **Check Troubleshooting**: See [Troubleshooting](#troubleshooting) section
2. **Review Logs**: Check console output for specific errors
3. **Validate Input**: Ensure transcript format is correct
4. **Test API**: Run `node test-gemini.js` to verify connection

### Resources

- **Google Gemini Docs**: https://ai.google.dev/docs
- **Node.js Docs**: https://nodejs.org/docs
- **Project Issues**: Create an issue with error logs

---

## 🎯 Success Criteria Checklist

Use this checklist to verify your setup:

- [ ] Node.js v16+ installed
- [ ] Dependencies installed (`npm install`)
- [ ] `.env` file created with valid API key
- [ ] Test script passes (`node test-gemini.js`)
- [ ] Transcript files in `transcripts/` folder
- [ ] Correct transcript format (speaker labels)
- [ ] Output folder created
- [ ] Successfully processed at least 1 lesson
- [ ] CSV files generated in `output/`
- [ ] `report.json` shows "PASS" status

---

## 📚 Example Workflow

### Complete Example Session

```bash
# 1. Setup
cd ai-content-extraction
npm install

# 2. Configure
echo "GEMINI_API_KEY=AIzaSy..." > .env

# 3. Test
node test-gemini.js
# ✅ Success: API works!

# 4. Add transcripts
cat > transcripts/lesson1.txt << EOF
Teacher: Hello! Today we learn about routines.
Student: Hello. I wake up at 7 o'clock.
Teacher: Great! What do you do next?
Student: I brush my tooths.
Teacher: Good try! We say "teeth" not "tooths".
Student: Oh! I brush my teeth.
EOF

# 5. Run
node src/index.js

# 6. Check output
ls output/
# lesson1_fillinblank_2025-10-03.csv
# lesson1_flashcards_2025-10-03.csv
# lesson1_spelling_2025-10-03.csv
# report.json

# 7. View results
cat output/report.json
```

---

## 🎓 Educational Use

This tool is designed for:

- **Language Teachers**: Automate exercise creation
- **EdTech Platforms**: Integrate into learning systems
- **Content Creators**: Generate practice materials
- **Researchers**: Analyze lesson patterns
- **Students**: Self-study material generation

---

## ⚡ Quick Start Summary

```bash
# 1. Install
npm install @google/generative-ai dotenv

# 2. Configure
echo "GEMINI_API_KEY=YOUR_KEY" > .env

# 3. Add transcripts to transcripts/

# 4. Run
node src/index.js

# 5. Check output/ folder
```

---

**Built with ❤️ using Google Gemini AI**

**Version**: 1.0.0  
**Last Updated**: October 2025