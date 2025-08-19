import React from "react";
import { useVotes } from "./VoteContext";
import "./App.css";

export default function VotingPage() {
  const { votes, castVote } = useVotes();

  return (
    <div className="page">
      <h1>Voting Page</h1>
      <div className="card-container">
        {Object.keys(votes).map((candidate) => (
          <div key={candidate} className="card">
            <h2>Candidate {candidate}</h2>
            <p>Votes: {votes[candidate]}</p>
            <button onClick={() => castVote(candidate)}>Vote</button>
          </div>
        ))}
      </div>
    </div>
  );
}
