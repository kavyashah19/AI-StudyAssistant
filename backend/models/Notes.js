const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
        },

        fileName: {
            type: String,
        },

        filePath: {
            type: String,
        },

        extractedText: {
            type: String,
        },

        uploadedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
        },

        summary: {
            type: String,
            default: "",
        },

        flashcards: {
            type: Array,
            default: [],
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("Note", noteSchema);