import React from "react";
import { useVotes } from "./VoteContext";
import "./App.css";

export default function ResultsPage() {
  const { votes, totalVotes, leadingCandidate } = useVotes();

  return (
    <div className="page results">
      <h1>Results Page</h1>
      <ul>
        {Object.entries(votes).map(([candidate, count]) => (
          <li key={candidate}>Candidate {candidate}: {count} votes</li>
        ))}
      </ul>
      <p>Total Votes: {totalVotes}</p>
      <p><strong>Leading Candidate: {leadingCandidate}</strong></p>
    </div>
  );
}
