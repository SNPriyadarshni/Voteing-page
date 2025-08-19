import React, { createContext, useContext, useState } from "react";

const VoteContext = createContext();
export const useVotes = () => useContext(VoteContext);

export function VoteProvider({ children }) {
  const [votes, setVotes] = useState({ A: 0, B: 0, C: 0 });

  const castVote = (candidate) => {
    setVotes((prev) => ({ ...prev, [candidate]: prev[candidate] + 1 }));
  };

  const totalVotes = Object.values(votes).reduce((a, b) => a + b, 0);

  const leadingCandidate = Object.entries(votes).reduce(
    (max, [name, count]) => (count > max.count ? { name, count } : max),
    { name: "None", count: 0 }
  ).name;

  return (
    <VoteContext.Provider value={{ votes, castVote, totalVotes, leadingCandidate }}>
      {children}
    </VoteContext.Provider>
  );
}
