const Note = require("../models/Notes");

const {
  generateContent,
} = require("../services/geminiService");


// ======================
// Generate Summary
// ======================

const generateSummary = async (req, res) => {
  try {
    const note = await Note.findOne({
      _id: req.params.id,
      uploadedBy: req.user.id,
    });

    if (!note) {
      return res.status(404).json({
        message: "Note not found",
      });
    }

    // Return existing summary if already generated
    if (note.summary) {
      return res.status(200).json({
        title: note.title,
        summary: note.summary,
      });
    }

    const prompt = `
Convert the following notes into exam revision notes.

Rules:
- Use short bullet points.
- Use simple language.
- Keep only important concepts.
- No markdown symbols.
- No headings.
- No bold text.
- Output plain text only.

Notes:
${note.extractedText}
`;

    const summary = await generateContent(prompt);

    note.summary = summary;

    await note.save();

    res.status(200).json({
      title: note.title,
      summary,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// ======================
// Generate Flashcards
// ======================

const generateFlashcards = async (req, res) => {
  try {
    const note = await Note.findOne({
      _id: req.params.id,
      uploadedBy: req.user.id,
    });

    if (!note) {
      return res.status(404).json({
        message: "Note not found",
      });
    }

    // Return existing flashcards if already generated
    if (note.flashcards?.length > 0) {
      return res.status(200).json({
        flashcards: note.flashcards,
      });
    }

    const prompt = `
Create 10 study flashcards from the notes.

Return ONLY valid JSON.

Format:

[
  {
    "question": "Question here",
    "answer": "Answer here"
  }
]

Notes:
${note.extractedText}
`;

    const response = await generateContent(prompt);

    const cleanedResponse = response
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const flashcards =
      JSON.parse(cleanedResponse);

    note.flashcards = flashcards;

    await note.save();

    res.status(200).json({
      flashcards,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// ======================
// AI Chat
// ======================

const chatWithNote = async (req, res) => {
  try {
    const note = await Note.findOne({
      _id: req.params.id,
      uploadedBy: req.user.id,
    });

    if (!note) {
      return res.status(404).json({
        message: "Note not found",
      });
    }

    const { question } = req.body;

    if (!question || !question.trim()) {
      return res.status(400).json({
        message: "Question is required",
      });
    }

    const prompt = `
You are an AI Study Assistant.

Answer the question using ONLY the uploaded notes.

Instructions:
- Give a direct answer immediately.
- Use simple language suitable for exam preparation.
- Keep the answer between 2 and 5 lines.
- Do not mention the notes.
- Do not start with phrases like:
  "Based on the notes"
  "According to the notes"
  "The notes state"
- Do not use markdown.
- Do not use headings.
- Do not use bullet points.
- Do not explain extra information that is not asked.
- If the answer is not available in the notes, reply exactly:
  "Answer not found in the uploaded notes."

Notes:
${note.extractedText}

Question:
${question}
`;

    const answer =
      await generateContent(prompt);

    res.status(200).json({
      answer,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


module.exports = {
  generateSummary,
  generateFlashcards,
  chatWithNote,
};