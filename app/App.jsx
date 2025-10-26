// src/App.jsx

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";

function App() {
  return (
    <Router>
      <Routes>
        {/* Route vers la page d’accueil */}
        <Route path="/" element={<HomePage />} />

      </Routes>
    </Router>
  );
}

export default App;
