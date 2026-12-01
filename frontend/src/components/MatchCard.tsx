interface MatchCardProps {
  userName: string;
  offer: string;
  requirement: string;
  matchType: "ONE_WAY" | "MUTUAL" | "MULTI_USER";
  compatibility: number;
  onConnect: () => void;
  connecting?: boolean;
}

function MatchCard({
  userName,
  offer,
  requirement,
  matchType,
  compatibility,
  onConnect,
  connecting = false
}: MatchCardProps) {
  return (
    <article className="match-card">
      <h3>{userName}</h3>
      <p>Offers: {offer}</p>
      <p>Needs: {requirement}</p>
      <p>Match type: {matchType.replaceAll("_", " ")}</p>
      <p>Compatibility: {compatibility}%</p>
      <button type="button" onClick={onConnect} disabled={connecting}>
        {connecting ? "Sending…" : "Connect"}
      </button>
    </article>
  );
}

export default MatchCard;
