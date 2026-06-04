import { Routes, Route } from "react-router-dom";

import Home from "./pages/home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import UploadNotes from "./pages/UploadNotes";
import Notes from "./pages/Notes";
import NoteDetails from "./pages/NoteDetails";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/login" element={<Login />} />

      <Route path="/signup" element={<Signup />} />

      <Route path="/dashboard" element={<Dashboard />} />

      <Route path="/Profile" element={<Profile />} />

      <Route path="/upload" element={<UploadNotes />} />

      <Route path="/notes" element={<Notes />} />

      <Route
        path="/notes/:id"
        element={<NoteDetails />}
      />

      <Route
        path="/notes/:id"
        element={<NoteDetails />}
      />
    </Routes>
  );
}

export default App;