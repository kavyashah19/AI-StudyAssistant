const Note = require("../models/Notes");
const pdfParse = require("pdf-parse");
const fs = require("fs");
const extractTextFromImage = require("../services/ocrService");

const uploadNote = async (req, res) => {

    try {

        if (!req.file) {
            return res.status(400).json({
                message: "Please upload a file"
            });
        }

        let extractedText = "";

        if (req.file.mimetype === "application/pdf") {

            const dataBuffer = fs.readFileSync(req.file.path);

            const pdfData = await pdfParse(dataBuffer);

            extractedText = pdfData.text;

        } else if (req.file.mimetype.startsWith("image/")) {

            extractedText = await extractTextFromImage(
                req.file.path
            );

        }

        const note = await Note.create({

            title: req.body.title,

            fileName: req.file.filename,

            filePath: req.file.path,

            extractedText,

            uploadedBy: req.user.id

        });

        res.status(201).json({
            message: "Note uploaded successfully",
            note
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
const getNoteById = async (req, res) => {

    try {

        const note = await Note.findOne({
            _id: req.params.id,
            uploadedBy: req.user.id
        });

        if (!note) {
            return res.status(404).json({
                message: "Note not found"
            });
        }

        res.status(200).json(note);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

const getDashboardStats = async (req, res) => {
  try {
    const notes = await Note.find({
      uploadedBy: req.user.id,
    });

    const totalNotes = notes.length;

    const totalSummaries = notes.filter(
      (note) => note.summary
    ).length;

    const totalFlashcards = notes.filter(
      (note) => note.flashcards?.length > 0
    ).length;

    res.json({
      totalNotes,
      totalSummaries,
      totalFlashcards,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getNotes = async (req, res) => {

    try {

        const notes = await Note.find({
            uploadedBy: req.user.id
        }).sort({ createdAt: -1 });

        res.status(200).json(notes);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

const updateNote = async (req, res) => {

    try {

        const note = await Note.findOne({
            _id: req.params.id,
            uploadedBy: req.user.id
        });

        if (!note) {
            return res.status(404).json({
                message: "Note not found"
            });
        }

        note.title = req.body.title || note.title;

        const updatedNote = await note.save();

        res.status(200).json({
            message: "Note updated successfully",
            note: updatedNote
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

const deleteNote = async (req, res) => {

    try {

        const note = await Note.findOne({
            _id: req.params.id,
            uploadedBy: req.user.id
        });

        if (!note) {
            return res.status(404).json({
                message: "Note not found"
            });
        }

        // Delete uploaded file from uploads folder
        if (fs.existsSync(note.filePath)) {
            fs.unlinkSync(note.filePath);
        }

        await note.deleteOne();

        res.status(200).json({
            message: "Note deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

module.exports = {
  uploadNote,
  getNoteById,
  getNotes,
  updateNote,
  deleteNote,
  getDashboardStats,
};