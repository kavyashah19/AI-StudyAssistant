import { useEffect, useState } from "react";
import { FaUserCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import API from "../services/api";

function Profile() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [notesCount, setNotesCount] = useState(0);

  useEffect(() => {
    fetchProfile();
    fetchNotes();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await API.get("/auth/profile");
      setUser(response.data.user);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchNotes = async () => {
    try {
      const response = await API.get("/notes");
      setNotesCount(response.data.length);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gray-100 dark:bg-gray-950">

        <div className="mx-auto max-w-7xl px-6 py-10">

          {/* Profile Hero */}
          <div className="rounded-3xl bg-white p-8 shadow dark:bg-gray-900">

            <div className="flex flex-col items-center text-center">

              <FaUserCircle
                size={120}
                className="text-blue-600"
              />

              <h1 className="mt-4 text-3xl font-bold text-gray-900 dark:text-white">
                {user?.name || "Student"}
              </h1>


              <p className="mt-2 text-gray-600 dark:text-gray-400">
                {user?.email}
              </p>

            </div>

          </div>

          {/* Statistics */}
          <div className="mt-8">

            <h2 className="mb-4 text-2xl font-bold dark:text-white">
              Study Statistics
            </h2>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">

              <div className="rounded-2xl bg-white p-6 shadow dark:bg-gray-900">
                <h3 className="text-gray-500">
                  Notes Uploaded
                </h3>

                <p className="mt-3 text-3xl font-bold text-blue-600">
                  {notesCount}
                </p>
              </div>

              <div className="rounded-2xl bg-white p-6 shadow dark:bg-gray-900">
                <h3 className="text-gray-500">
                  Summaries
                </h3>

                <p className="mt-3 text-3xl font-bold text-green-600">
                  0
                </p>
              </div>

              <div className="rounded-2xl bg-white p-6 shadow dark:bg-gray-900">
                <h3 className="text-gray-500">
                  Flashcards
                </h3>

                <p className="mt-3 text-3xl font-bold text-purple-600">
                  0
                </p>
              </div>

              <div className="rounded-2xl bg-white p-6 shadow dark:bg-gray-900">
                <h3 className="text-gray-500">
                  Quizzes
                </h3>

                <p className="mt-3 text-3xl font-bold text-orange-600">
                  0
                </p>
              </div>

            </div>

          </div>

          {/* Two Column Layout */}
          <div className="mt-8 grid gap-8 lg:grid-cols-2">

            {/* Recent Activity */}
            <div className="rounded-2xl bg-white p-6 shadow dark:bg-gray-900">

              <h2 className="mb-6 text-2xl font-bold dark:text-white">
                Recent Activity
              </h2>

              <div className="space-y-4">

                <div className="rounded-xl bg-gray-50 p-4 dark:bg-gray-800">
                  Uploaded study notes
                </div>

                <div className="rounded-xl bg-gray-50 p-4 dark:bg-gray-800">
                  Started learning with AI Study Assistant
                </div>

                <div className="rounded-xl bg-gray-50 p-4 dark:bg-gray-800">
                  Account created successfully
                </div>

              </div>

            </div>

            {/* Account Information */}
            <div className="rounded-2xl bg-white p-6 shadow dark:bg-gray-900">

              <h2 className="mb-6 text-2xl font-bold dark:text-white">
                Account Information
              </h2>

              <div className="space-y-6">

                <div>
                  <p className="text-sm text-gray-500">
                    Full Name
                  </p>

                  <h3 className="text-lg font-semibold dark:text-white">
                    {user?.name}
                  </h3>
                </div>

                <div>
                  <p className="text-sm text-gray-500">
                    Email Address
                  </p>

                  <h3 className="text-lg font-semibold dark:text-white">
                    {user?.email}
                  </h3>
                </div>

                <div>
                  <p className="text-sm text-gray-500">
                    Membership Status
                  </p>

                  <h3 className="text-lg font-semibold text-green-600">
                    Active
                  </h3>
                </div>

              </div>

            </div>

          </div>

          {/* Quick Actions */}
          <div className="mt-8 rounded-2xl bg-white p-6 shadow dark:bg-gray-900">

            <h2 className="mb-6 text-2xl font-bold dark:text-white">
              Quick Actions
            </h2>

            <div className="flex flex-wrap gap-4">

              <button
                onClick={() => navigate("/upload")}
                className="rounded-xl bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"
              >
                Upload Notes
              </button>

              <button
                onClick={() => navigate("/notes")}
                className="rounded-xl bg-gray-900 px-6 py-3 text-white hover:bg-black"
              >
                View Notes
              </button>

            </div>

          </div>

        </div>

      </div>
    </>
  );
}

export default Profile;