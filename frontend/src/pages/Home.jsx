import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import {
  FaFilePdf,
  FaRobot,
  FaBookOpen,
  FaBrain,
  FaQuestionCircle,
  FaImage,
} from "react-icons/fa";

function Home() {
  const features = [
    {
      icon: <FaFilePdf size={30} />,
      title: "Smart Notes Upload",
      description:
        "Upload PDF notes and study materials instantly.",
    },
    {
      icon: <FaImage size={30} />,
      title: "OCR Extraction",
      description:
        "Extract text from images and handwritten notes.",
    },
    {
      icon: <FaBookOpen size={30} />,
      title: "AI Summaries",
      description:
        "Generate concise summaries from lengthy notes.",
    },
    {
      icon: <FaBrain size={30} />,
      title: "Flashcards",
      description:
        "Create smart flashcards for quick revision.",
    },
    {
      icon: <FaQuestionCircle size={30} />,
      title: "Quiz Generator",
      description:
        "Automatically generate quizzes and MCQs.",
    },
    {
      icon: <FaRobot size={30} />,
      title: "AI Chat",
      description:
        "Ask questions directly from your uploaded notes.",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900 dark:bg-gray-950 dark:text-white">
      <Navbar />

      {/* Hero Section */}
      <section className="px-6 py-24">
        <div className="w-full text-center">
          <h1 className="mb-6 text-5xl font-bold md:text-7xl">
            Learn Smarter with
            <span className="block text-blue-600">
              AI Study Assistant
            </span>
          </h1>

          <p className="mx-auto mb-8 max-w-3xl text-lg text-gray-600 dark:text-gray-400">
            Upload your notes, extract text from PDFs and
            images, generate summaries, create flashcards,
            take quizzes, and chat with your notes using AI.
          </p>

          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              to="/signup"
              className="rounded-lg bg-blue-600 px-8 py-3 font-semibold text-white transition hover:bg-blue-700 inline-block text-center"
            >
              Get Started
            </Link>

            <a
              href="#features"
              className="rounded-lg border border-gray-300 px-8 py-3 font-semibold dark:border-gray-700 inline-block text-center"
            >
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section
        id="features"
        className="bg-gray-50 px-6 py-20 dark:bg-gray-900"
      >
        <div className="w-full">
          <h2 className="mb-12 text-center text-4xl font-bold">
            Features
          </h2>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <div
                key={index}
                className="rounded-xl bg-white p-6 shadow-md transition hover:-translate-y-2 hover:shadow-xl dark:bg-gray-800"
              >
                <div className="mb-4 text-blue-600">
                  {feature.icon}
                </div>

                <h3 className="mb-3 text-xl font-semibold">
                  {feature.title}
                </h3>

                <p className="text-gray-600 dark:text-gray-400">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section
        id="how-it-works"
        className="px-6 py-20"
      >
        <div className="w-full">
          <h2 className="mb-12 text-center text-4xl font-bold">
            How It Works
          </h2>

          <div className="grid gap-8 md:grid-cols-4">
            {[
              "Upload Notes",
              "Extract Text",
              "AI Processing",
              "Study Smarter",
            ].map((step, index) => (
              <div
                key={index}
                className="rounded-xl border border-gray-200 p-6 text-center dark:border-gray-800"
              >
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-xl font-bold text-white">
                  {index + 1}
                </div>

                <h3 className="font-semibold">{step}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 px-6 py-20 text-center text-white">
        <div className="w-full">
          <h2 className="mb-4 text-4xl font-bold">
            Start Learning Smarter Today
          </h2>

          <p className="mb-8 text-lg">
            Transform your notes into summaries,
            flashcards, quizzes, and AI-powered study
            sessions.
          </p>

          <Link
            to="/signup"
            className="rounded-lg bg-white px-8 py-3 font-semibold text-blue-600 transition hover:bg-gray-100 inline-block"
          >
            Create Free Account
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer
        id="about"
        className="border-t border-gray-200 px-6 py-8 text-center dark:border-gray-800"
      >
        <p className="text-gray-600 dark:text-gray-400">
          © 2026 AI Study Assistant. Built using MERN,
          OCR and AI.
        </p>
      </footer>
    </div>
  );
}

export default Home;