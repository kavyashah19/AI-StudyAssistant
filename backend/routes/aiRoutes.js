const express = require("express");

const router = express.Router();

const protect = require(
  "../middleware/authMiddleware"
);

const {
  generateSummary,
  generateFlashcards,
  chatWithNote,
} = require("../controllers/aiController");

console.log("protect =", typeof protect);
console.log("generateSummary =", typeof generateSummary);

router.post(
  "/summary/:id",
  protect,
  generateSummary
);


router.post(
  "/flashcards/:id",
  protect,
  generateFlashcards
);

router.post(
  "/chat/:id",
  protect,
  chatWithNote
);

module.exports = router;