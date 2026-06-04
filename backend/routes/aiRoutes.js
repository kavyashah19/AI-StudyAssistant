const express = require("express");

const router = express.Router();

const protect = require(
  "../middleware/authMiddleware"
);

const {
  generateSummary,
} = require(
  "../controllers/aiController"
);

console.log("protect =", typeof protect);
console.log("generateSummary =", typeof generateSummary);

router.post(
  "/summary/:id",
  protect,
  generateSummary
);

module.exports = router;