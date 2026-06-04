import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import API from "../services/api";

function UploadNotes() {

  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [file, setFile] = useState(null);

  const [loading, setLoading] = useState(false);

  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (!file) {
      return alert("Please select a file");
    }

    try {

      setLoading(true);

      const formData = new FormData();

      formData.append("title", title);

      formData.append("file", file);

      const response = await API.post(
        "/notes/upload",
        formData
      );

      setMessage(
        response.data.message
      );

      setTimeout(() => {
        navigate("/dashboard");
      }, 1500);

    } catch (error) {
      console.log("Full Error:", error);
      console.log("Response Data:", error.response?.data);
      console.log("Status:", error.response?.status);

      setMessage(
        error.response?.data?.message || "Upload failed"
      );
    } finally {

      setLoading(false);

    }

  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gray-100 dark:bg-gray-950">

        <div className="mx-auto max-w-2xl px-6 py-10">

          <div className="rounded-2xl bg-white p-8 shadow dark:bg-gray-900">

            <h1 className="mb-6 text-3xl font-bold dark:text-white">
              Upload Notes
            </h1>

            <form
              onSubmit={handleSubmit}
              className="space-y-6"
            >

              <div>

                <label className="block mb-2 font-medium">
                  Note Title
                </label>

                <input
                  type="text"
                  value={title}
                  onChange={(e) =>
                    setTitle(e.target.value)
                  }
                  required
                  className="w-full rounded-lg border p-3"
                />

              </div>

              <div>

                <label className="block mb-2 font-medium">
                  Upload File
                </label>

                <input
                  type="file"
                  accept=".pdf,image/*"
                  onChange={(e) =>
                    setFile(
                      e.target.files[0]
                    )
                  }
                  required
                />

              </div>

              <button
                type="submit"
                disabled={loading}
                className="rounded-lg bg-blue-600 px-6 py-3 text-white"
              >
                {loading
                  ? "Uploading..."
                  : "Upload Notes"}
              </button>

            </form>

            {message && (
              <p className="mt-4">
                {message}
              </p>
            )}

          </div>

        </div>

      </div>
    </>
  );
}

export default UploadNotes;