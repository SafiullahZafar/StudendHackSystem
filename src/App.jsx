import { Routes, Route } from "react-router-dom";
import StartingPg from "./pages/StartingPg";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Flashcards from "./pages/Flashcards";

function App() {
  return (
    <Routes>
      <Route path="/" element={<StartingPg />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/flashcards" element={<Flashcards />} />
    </Routes>
  );
}

export default App;
