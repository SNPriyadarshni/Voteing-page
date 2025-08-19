import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { VoteProvider } from "./VoteContext";
import VotingPage from "./VotingPage";
import ResultsPage from "./ResultsPage";

function App() {
  return (
    <VoteProvider>
      <Router>
        <nav style={{ padding: 12, background: "#2563eb", color: "white", display: "flex", gap: 12 }}>
          <Link to="/" style={{ color: "white" }}>Vote</Link>
          <Link to="/results" style={{ color: "white" }}>Results</Link>
        </nav>
        <Routes>
          <Route path="/" element={<VotingPage />} />
          <Route path="/results" element={<ResultsPage />} />
        </Routes>
      </Router>
    </VoteProvider>
  );
}

export default App;
