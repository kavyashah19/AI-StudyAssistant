import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaMoon,
  FaSun,
  FaUserCircle,
} from "react-icons/fa";

function Navbar() {
  const navigate = useNavigate();

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  const [menuOpen, setMenuOpen] = useState(false);

  const token = localStorage.getItem("token");

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-950">

      <div className="flex h-16 w-full items-center justify-between px-6">

        {/* Logo */}
        <Link
          to={token ? "/dashboard" : "/"}
          className="text-2xl font-bold text-blue-600"
        >
          AI Study Assistant
        </Link>

        {/* Center Navigation */}
        <div className="hidden md:flex items-center gap-8">

          {!token ? (
            <>
              <a
                href="#features"
                className="text-gray-700 hover:text-blue-600 dark:text-gray-300"
              >
                Features
              </a>

              <a
                href="#how-it-works"
                className="text-gray-700 hover:text-blue-600 dark:text-gray-300"
              >
                How It Works
              </a>

              <a
                href="#about"
                className="text-gray-700 hover:text-blue-600 dark:text-gray-300"
              >
                About
              </a>
            </>
          ) : (
            <>
              <Link
                to="/dashboard"
                className="font-medium text-gray-700 hover:text-blue-600 dark:text-gray-300"
              >
                Dashboard
              </Link>

              <Link
                to="/notes"
                className="font-medium text-gray-700 hover:text-blue-600 dark:text-gray-300"
              >
                My Notes
              </Link>

              <Link
                to="/upload"
                className="font-medium text-gray-700 hover:text-blue-600 dark:text-gray-300"
              >
                Upload Notes
              </Link>
            </>
          )}

        </div>

        {/* Right Side */}
        <div className="flex items-center gap-4">

          {!token ? (
            <>
              <Link
                to="/login"
                className="hidden md:block text-gray-700 hover:text-blue-600 dark:text-gray-300"
              >
                Login
              </Link>

              <Link
                to="/signup"
                className="rounded-lg bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700"
              >
                Sign Up
              </Link>
            </>
          ) : (
            <div className="relative">

              <button
                onClick={() =>
                  setMenuOpen(!menuOpen)
                }
                className="flex items-center gap-2 rounded-lg px-2 py-1 hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                <FaUserCircle
                  size={28}
                  className="text-gray-700 dark:text-gray-300"
                />

                <span className="font-medium text-gray-700 dark:text-gray-300">
                  {user?.name || "User"}
                </span>
              </button>

              {menuOpen && (
                <div className="absolute right-0 mt-2 w-52 overflow-hidden rounded-lg border border-gray-200 bg-white shadow-lg dark:border-gray-700 dark:bg-gray-900">

                  <div className="border-b px-4 py-3 dark:border-gray-700">
                    <p className="font-semibold dark:text-white">
                      {user?.name}
                    </p>

                    <p className="text-sm text-gray-500">
                      {user?.email}
                    </p>
                  </div>

                  <Link
                    to="/Profile"
                    onClick={() =>
                      setMenuOpen(false)
                    }
                    className="block px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-800"
                  >
                    Profile
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="w-full px-4 py-3 text-left text-red-600 hover:bg-gray-100 dark:hover:bg-gray-800"
                  >
                    Logout
                  </button>

                </div>
              )}

            </div>
          )}

          {/* Dark Mode Toggle */}
          <button
            onClick={() =>
              setDarkMode(!darkMode)
            }
            className="rounded-lg p-2 hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            {darkMode ? <FaSun /> : <FaMoon />}
          </button>

        </div>

      </div>

    </nav>
  );
}

export default Navbar;