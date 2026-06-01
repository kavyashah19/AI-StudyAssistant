const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const upload = require("../middleware/uploadMiddleware");

const {
    uploadNote,
    getNoteById,
    getNotes,
    updateNote,
    deleteNote
} = require("../controllers/notesController");

// Get all notes of logged-in user
router.get(
    "/",
    protect,
    getNotes
);

// Get single note
router.get(
    "/:id",
    protect,
    getNoteById
);

// Update note title
router.put(
    "/:id",
    protect,
    updateNote
);

// Delete note
router.delete(
    "/:id",
    protect,
    deleteNote
);

// Upload note
router.post(
    "/upload",
    protect,
    upload.single("file"),
    uploadNote
);

module.exports = router;