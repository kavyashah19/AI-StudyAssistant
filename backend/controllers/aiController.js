const Note = require("../models/Notes");
const {
    generateContent,
} = require("../services/geminiService");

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
Convert the following study notes into exam revision notes.

Instructions:
- Use short bullet points.
- Use simple and clear language.
- Remove unnecessary details.
- Do not use markdown symbols.
- Do not use headings like ###.
- Do not use bold formatting.
- Output plain text only.



        Notes:
${ note.extractedText }
        `;

    const summary = await generateContent(prompt);

    // Save summary in MongoDB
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

module.exports = {
  generateSummary,
};