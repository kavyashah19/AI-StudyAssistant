import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import API from "../services/api";

function NoteDetails() {
  const { id } = useParams();

  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);

  const [summary, setSummary] = useState("");
  const [loadingSummary, setLoadingSummary] = useState(false);

  const [flashcards, setFlashcards] = useState([]);
  const [loadingFlashcards, setLoadingFlashcards] = useState(false);


  const [question, setQuestion] = useState("");

  const [chatMessages, setChatMessages] =
    useState([]);

  const [chatLoading, setChatLoading] =
    useState(false);

  useEffect(() => {
    fetchNote();
  }, []);

  const fetchNote = async () => {
    try {
      const response = await API.get(`/notes/${id}`);

      setNote(response.data);
      setSummary(response.data.summary || "");
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateSummary = async () => {
    try {
      setLoadingSummary(true);

      const response = await API.post(
        `/ai/summary/${id}`
      );

      setSummary(response.data.summary);
    }
    catch (error) {
      console.log("Full Error:", error);
      console.log("Response:", error.response);
      console.log("Data:", error.response?.data);

      alert(
        error.response?.data?.message ||
        "Failed to generate summary"
      );
    } finally {
      setLoadingSummary(false);
    }
  };
  const handleGenerateFlashcards = async () => {
    try {
      setLoadingFlashcards(true);

      const response = await API.post(
        `/ai/flashcards/${id}`
      );

      setFlashcards(
        response.data.flashcards
      );

    } catch (error) {
      console.log(error);
    } finally {
      setLoadingFlashcards(false);
    }
  };

  const handleAskQuestion = async () => {
    if (!question.trim()) return;

    try {
      setChatLoading(true);

      const response = await API.post(
        `/ai/chat/${id}`,
        {
          question,
        }
      );

      setChatMessages((prev) => [
        ...prev,
        {
          role: "user",
          text: question,
        },
        {
          role: "assistant",
          text: response.data.answer,
        },
      ]);

      setQuestion("");

    } catch (error) {
      console.log(error);
    } finally {
      setChatLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="p-10">
        Loading...
      </div>
    );
  }

  return (
    <>
      <Navbar />

      <div className="min-h-screen w-full bg-gray-100 dark:bg-gray-950">
        <div className="w-full px-6 py-10">

          {/* Header */}

          <div className="rounded-2xl bg-white p-8 shadow dark:bg-gray-900">
            <h1 className="text-3xl font-bold dark:text-white">
              {note.title}
            </h1>

            <p className="mt-3 text-gray-500">
              {note.fileName}
            </p>
          </div>

          {/* AI Actions */}

          <div className="mt-8 flex gap-4">
            <button
              onClick={handleGenerateSummary}
              disabled={loadingSummary}
              className="flex-1 rounded-xl bg-blue-600 p-4 text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loadingSummary
                ? "Generating..."
                : "Generate Summary"}
            </button>

            <button
              onClick={handleGenerateFlashcards}
              disabled={loadingFlashcards}
              className="flex-1 rounded-xl bg-purple-600 p-4 text-white hover:bg-purple-700"
            >
              {loadingFlashcards
                ? "Generating..."
                : "Flashcards"}
            </button>

           
          </div>

          {/* AI Summary */}

          {summary && (
            <div className="mt-8 rounded-2xl bg-white p-8 shadow dark:bg-gray-900">
              <h2 className="mb-6 text-2xl font-bold dark:text-white">
                AI Summary
              </h2>

              <div className="rounded-lg border border-gray-200 bg-gray-50 p-5 dark:border-gray-700 dark:bg-gray-800">
                <pre className="whitespace-pre-wrap text-sm text-gray-700 dark:text-gray-300">
                  {summary}
                </pre>
              </div>
            </div>
          )}

          {flashcards.length > 0 && (
            <div className="mt-8 rounded-2xl bg-white p-8 shadow dark:bg-gray-900">

              <h2 className="mb-6 text-2xl font-bold dark:text-white">
                Flashcards
              </h2>

              <div className="grid gap-4">

                {flashcards.map((card, index) => (
                  <div
                    key={index}
                    className="rounded-lg border p-5"
                  >
                    <h3 className="font-semibold">
                      Q. {card.question}
                    </h3>

                    <p className="mt-2 text-gray-600">
                      {card.answer}
                    </p>
                  </div>
                ))}

              </div>

            </div>
          )}

          <div className="mt-8 rounded-2xl bg-white p-8 shadow dark:bg-gray-900">

            <h2 className="mb-6 text-2xl font-bold dark:text-white">
              AI Chat
            </h2>

            <div className="space-y-4 max-h-[400px] overflow-y-auto">

              {chatMessages.map((msg, index) => (
                <div
                  key={index}
                  className={`rounded-lg p-3 ${msg.role === "user"
                    ? "bg-blue-100"
                    : "bg-gray-100"
                    }`}
                >
                  <p>{msg.text}</p>
                </div>
              ))}

            </div>

            <div className="mt-4 flex gap-3">

              <input
                type="text"
                value={question}
                onChange={(e) =>
                  setQuestion(e.target.value)
                }
                placeholder="Ask a question..."
                className="flex-1 rounded-lg border p-3"
              />

              <button
                onClick={handleAskQuestion}
                disabled={chatLoading}
                className="rounded-lg bg-blue-600 px-5 py-3 text-white"
              >
                {chatLoading
                  ? "Thinking..."
                  : "Ask"}
              </button>

            </div>

          </div>

          {/* Extracted Text */}

          <div className="mt-8 rounded-2xl bg-white p-8 shadow dark:bg-gray-900">
            <h2 className="mb-6 text-2xl font-bold dark:text-white">
              Extracted Text
            </h2>

            <div className="max-h-[600px] overflow-y-auto rounded-lg border border-gray-200 bg-gray-50 p-5 dark:border-gray-700 dark:bg-gray-800">
              <pre className="whitespace-pre-wrap text-sm text-gray-700 dark:text-gray-300">
                {note.extractedText}
              </pre>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}

export default NoteDetails;