import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import API from "../services/api";

function Notes() {
    const navigate = useNavigate();

    const [notes, setNotes] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchNotes();
    }, []);

    const fetchNotes = async () => {
        try {
            console.log("Step 1");

            const response = await API.get("/notes");

            console.log("Step 2");
            console.log(response.data);

            setNotes(response.data);

        } catch (error) {
            console.log("Step 3");
            console.log(error);

        } finally {
            console.log("Step 4");
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this note?"
        );

        if (!confirmDelete) return;

        try {
            await API.delete(`/notes/${id}`);

            setNotes(
                notes.filter(
                    (note) => note._id !== id
                )
            );
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <>
            <Navbar />

            <div className="min-h-screen bg-gray-100 dark:bg-gray-950">

                <div className="mx-auto max-w-7xl px-6 py-10">

                    {/* Header */}
                    <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

                        <div>
                            <h1 className="text-4xl font-bold dark:text-white">
                                My Notes
                            </h1>

                            <p className="mt-2 text-gray-600 dark:text-gray-400">
                                Manage all your uploaded notes.
                            </p>
                        </div>

                        <button
                            onClick={() =>
                                navigate("/upload")
                            }
                            className="rounded-xl bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"
                        >
                            Upload New Note
                        </button>

                    </div>

                    {/* Notes List */}
                    <div className="rounded-2xl bg-white p-6 shadow dark:bg-gray-900">

                        {loading ? (
                            <p className="text-gray-500">
                                Loading notes...
                            </p>
                        ) : notes.length === 0 ? (
                            <div className="py-10 text-center">

                                <h2 className="text-xl font-semibold dark:text-white">
                                    No Notes Found
                                </h2>

                                <p className="mt-2 text-gray-500">
                                    Upload your first note to begin.
                                </p>

                            </div>
                        ) : (
                            <div className="space-y-4">

                                {notes.map((note) => (
                                    <div
                                        key={note._id}
                                        className="flex flex-col gap-4 rounded-xl border border-gray-200 p-5 dark:border-gray-700 md:flex-row md:items-center md:justify-between"
                                    >

                                        <div>

                                            <h2 className="text-lg font-semibold dark:text-white">
                                                {note.title}
                                            </h2>

                                            <p className="text-sm text-gray-500">
                                                {note.fileName}
                                            </p>

                                        </div>

                                        <div className="flex gap-3">

                                            <button
                                                onClick={() =>
                                                    navigate(
                                                        `/notes/${note._id}`
                                                    )
                                                }
                                                className="rounded-lg bg-green-600 px-4 py-2 text-white hover:bg-green-700"
                                            >
                                                View Details
                                            </button>

                                            <button
                                                onClick={() =>
                                                    handleDelete(
                                                        note._id
                                                    )
                                                }
                                                className="rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700"
                                            >
                                                Delete
                                            </button>

                                        </div>

                                    </div>
                                ))}

                            </div>
                        )}

                    </div>

                </div>

            </div>
        </>
    );
}
export default Notes;