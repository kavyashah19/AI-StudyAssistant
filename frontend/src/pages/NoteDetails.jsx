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

        <div className="min-h-screen bg-gray-100 dark:bg-gray-950">
          <div className="mx-auto max-w-6xl px-6 py-10">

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

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              <button
                onClick={handleGenerateSummary}
                disabled={loadingSummary}
                className="rounded-xl bg-blue-600 p-4 text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loadingSummary
                  ? "Generating..."
                  : "Generate Summary"}
              </button>

              <button
                className="rounded-xl bg-purple-600 p-4 text-white hover:bg-purple-700"
              >
                Flashcards
              </button>

              <button
                className="rounded-xl bg-green-600 p-4 text-white hover:bg-green-700"
              >
                Generate Quiz
              </button>
            </div>

            {/* AI Summary */}

            {summary && (
              <div className="mt-8 rounded-2xl bg-white p-8 shadow dark:bg-gray-900">
                <h2 className="mb-6 text-2xl font-bold dark:text-white">
                  AI Summary
                </h2>

                <div className="rounded-lg border border-gray-200 bg-gray-50 p-5 dark:border-gray-700 dark:bg-gray-800">
                  <p className="leading-relaxed text-gray-700 dark:text-gray-300">
                    {summary}
                  </p>
                </div>
              </div>
            )}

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