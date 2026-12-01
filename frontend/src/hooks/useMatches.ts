import { useState } from "react";

import {
  getMyMatches,
  findMatches,
  type Match
} from "../services/matchService";

const useMatches = () => {
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchMatches = async () => {
    try {
      setLoading(true);

      const matches = await getMyMatches();
      setMatches(matches);
    } catch (error) {
      console.error("Failed to fetch matches", error);
    } finally {
      setLoading(false);
    }
  };

  const searchMatches = async () => {
    try {
      setLoading(true);

      const matches = await findMatches();
      setMatches(matches);
    } catch (error) {
      console.error("Failed to find matches", error);
    } finally {
      setLoading(false);
    }
  };

  return {
    matches,
    loading,
    fetchMatches,
    searchMatches
  };
};

export default useMatches;
