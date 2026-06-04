import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import API from "../services/api";

function Dashboard() {
    const navigate = useNavigate();

    const [notes, setNotes] = useState([]);
    const [loading, setLoading] = useState(true);

    const user = JSON.parse(
        localStorage.getItem("user")
    );

    useEffect(() => {
        const token = localStorage.getItem("token");

        if (!token) {
            navigate("/login");
            return;
        }

        fetchNotes();
    }, []);

    const fetchNotes = async () => {
        try {
            const response = await API.get("/notes");

            setNotes(response.data);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    const [stats, setStats] = useState({
        totalNotes: 0,
        totalSummaries: 0,
        totalFlashcards: 0,
    });
    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const response = await API.get(
                "/notes/stats/dashboard"
            );

            setStats(response.data);

        } catch (error) {
            console.log(error);
        }
    };

    return (
        <>
            <Navbar />

            <div className="min-h-screen bg-gray-100 dark:bg-gray-950">

                <div className="w-full px-6 py-8">

                    {/* Welcome Section */}
                    <div className="rounded-2xl bg-white p-8 shadow dark:bg-gray-900">

                        <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
                            Welcome Back, {user?.name || "Student"} 👋
                        </h1>

                        <p className="mt-3 text-gray-600 dark:text-gray-400">
                            Upload notes, generate summaries, create flashcards, and learn smarter with AI.
                        </p>

                    </div>

                    {/* Stats Cards */}
                    <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">

                        {/* Notes Uploaded */}
                        <div className="rounded-xl bg-white p-6 shadow dark:bg-gray-900">
                            <h3 className="text-gray-500">
                                Notes Uploaded
                            </h3>

                            <p className="mt-3 text-3xl font-bold text-blue-600">
                                {stats.totalNotes}
                            </p>
                        </div>

                        {/* Summaries */}
                        <div className="rounded-xl bg-white p-6 shadow dark:bg-gray-900">
                            <h3 className="text-gray-500">
                                Summaries Generated
                            </h3>

                            <p className="mt-3 text-3xl font-bold text-green-600">
                                {stats.totalSummaries}
                            </p>
                        </div>

                        {/* Flashcards */}
                        <div className="rounded-xl bg-white p-6 shadow dark:bg-gray-900">
                            <h3 className="text-gray-500">
                                Flashcards Created
                            </h3>

                            <p className="mt-3 text-3xl font-bold text-purple-600">
                                {stats.totalFlashcards}
                            </p>
                        </div>

                        {/* AI Chats */}
                        <div className="rounded-xl bg-white p-6 shadow dark:bg-gray-900">
                            <h3 className="text-gray-500">
                                AI Chats
                            </h3>

                            <p className="mt-3 text-3xl font-bold text-orange-600">
                                {stats.totalChats || 0}
                            </p>
                        </div>

                    </div>

                    {/* Quick Actions */}
                    <div className="mt-8">

                        <h2 className="mb-4 text-2xl font-bold dark:text-white">
                            Quick Actions
                        </h2>

                        <div className="grid gap-4 md:grid-cols-3">

                            <button
                                onClick={() => navigate("/upload")}
                                className="rounded-xl bg-blue-600 p-6 text-white shadow hover:bg-blue-700"
                            >
                                Upload Notes
                            </button>

                            <button
                                onClick={() => navigate("/notes")}
                                className="rounded-xl bg-green-600 p-6 text-white shadow hover:bg-green-700"
                            >
                                <h3>Generate Summary</h3>

                            </button>


                            <button
                                onClick={() => navigate("/notes")}
                                className="rounded-xl bg-purple-600 p-6 text-white shadow hover:bg-purple-700"
                            >
                                AI Chat
                            </button>

                        </div>

                    </div>

                    {/* Recent Notes */}
                    <div className="mt-10 rounded-2xl bg-white p-6 shadow dark:bg-gray-900">

                        <div className="mb-6 flex items-center justify-between">

                            <h2 className="text-2xl font-bold dark:text-white">
                                Recent Notes
                            </h2>

                            <button
                                onClick={() => navigate("/notes")}
                                className="text-blue-600 hover:underline"
                            >
                                View All
                            </button>

                        </div>

                        {loading ? (
                            <p className="text-gray-500">
                                Loading notes...
                            </p>
                        ) : notes.length === 0 ? (
                            <p className="text-gray-500">
                                No notes uploaded yet.
                            </p>
                        ) : (
                            <div className="space-y-4">

                                {notes.slice(0, 5).map((note) => (
                                    <div
                                        key={note._id}
                                        className="flex items-center justify-between rounded-xl border border-gray-200 p-4 dark:border-gray-700"
                                    >

                                        <div>
                                            <h3 className="font-semibold dark:text-white">
                                                {note.title}
                                            </h3>

                                            <p className="text-sm text-gray-500">
                                                {note.fileName}
                                            </p>
                                        </div>

                                        <button
                                            onClick={() =>
                                                navigate(`/notes/${note._id}`)
                                            }
                                            className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                                        >
                                            View
                                        </button>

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

export default Dashboard;