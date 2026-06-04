const { GoogleGenerativeAI } = require("@google/generative-ai");

const generateContent = async (prompt) => {
  try {
    const genAI = new GoogleGenerativeAI(
      process.env.GEMINI_API_KEY
    );

    const model = genAI.getGenerativeModel({
      model: "gemini-flash-latest",
    });

    const result =
      await model.generateContent(prompt);

    return result.response.text();

  } catch (error) {
    console.error("Gemini Error:", error);
    throw error;
  }
};

module.exports = {
  generateContent,
};