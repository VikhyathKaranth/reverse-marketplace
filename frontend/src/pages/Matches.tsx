import { useEffect, useState } from "react";
import MatchCard from "../components/MatchCard";
import { createExchangeProposal } from "../services/exchangeService";
import { getMyMatches, type Match } from "../services/matchService";

function Matches() {
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);
  const [sendingId, setSendingId] = useState("");
  const [feedback, setFeedback] = useState("");
  const [error, setError] = useState("");

  const loadMatches = async () => {
    try {
      setMatches(await getMyMatches());
      setError("");
    } catch {
      setError("Could not load matches. Post an offer and a need first, and check that the Node service is running.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { void loadMatches(); }, []);

  const connect = async (match: Match) => {
    setSendingId(match.id);
    setFeedback("");
    setError("");
    try {
      await createExchangeProposal({
        receiverId: match.receiverId,
        offeredListingId: match.offerListingId,
        requestedListingId: match.requirementListingId,
        message: `Hello ${match.userName}, I found your match for ${match.offeredListing}. Would you like to discuss an exchange?`
      });
      setFeedback(`Proposal sent to ${match.userName}.`);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Could not connect. Please try again.");
    } finally {
      setSendingId("");
    }
  };

  return (
    <section className="page-wrap page-section">
      <div className="page-heading">
        <div>
          <p className="eyebrow">GOOD THINGS START WITH A MATCH</p>
          <h1>My matches</h1>
          <p>People whose needs and offers overlap with yours.</p>
        </div>
        <button type="button" onClick={() => { setLoading(true); void loadMatches(); }}>Refresh matches</button>
      </div>
      {feedback && <p className="status-message" role="status">{feedback}</p>}
      {error && <p className="error-message" role="alert">{error}</p>}
      {loading && <p className="loading-message">Finding promising matches…</p>}
      {!loading && !error && matches.length === 0 && <div className="empty-results"><h2>No matches yet</h2><p>Post an offer and a need from different accounts to find an exchange partner.</p></div>}
      {!loading && matches.length > 0 && <div className="listing-grid">{matches.map((match) => <MatchCard key={match.id} userName={match.userName} offer={match.offeredListing} requirement={match.requestedListing} matchType={match.matchType} compatibility={match.compatibility} connecting={sendingId === match.id} onConnect={() => void connect(match)} />)}</div>}
    </section>
  );
}

export default Matches;
