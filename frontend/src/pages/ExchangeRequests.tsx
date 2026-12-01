import { useEffect, useState } from "react";
import {
  acceptExchange,
  getIncomingRequests,
  rejectExchange,
  sendCounterOffer,
  type ExchangeProposal
} from "../services/exchangeService";
import { getApiErrorMessage } from "../services/api";

function ExchangeRequests() {
  const [requests, setRequests] = useState<ExchangeProposal[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [counterId, setCounterId] = useState("");
  const [counterMessage, setCounterMessage] = useState("");
  const [busyId, setBusyId] = useState("");

  const loadRequests = async () => {
    try {
      setRequests(await getIncomingRequests());
      setError("");
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, "Could not load exchange requests. Check that the Node API is running."));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { void loadRequests(); }, []);

  const decide = async (request: ExchangeProposal, status: "accept" | "reject") => {
    setBusyId(request.id);
    setError("");
    try {
      const updated = status === "accept" ? await acceptExchange(request.id) : await rejectExchange(request.id);
      setRequests((current) => current.map((item) => item.id === request.id ? updated : item));
      setNotice(status === "accept" ? "Proposal accepted." : "Proposal declined.");
    } catch (actionError) {
      setError(actionError instanceof Error ? actionError.message : "Could not update this proposal.");
    } finally {
      setBusyId("");
    }
  };

  const counter = async (request: ExchangeProposal) => {
    setBusyId(request.id);
    setError("");
    try {
      await sendCounterOffer(request.id, {
        receiverId: request.senderId,
        offeredListingId: request.requestedListingId,
        requestedListingId: request.offeredListingId,
        message: counterMessage.trim() || "I'd like to suggest a different exchange."
      });
      setRequests((current) => current.map((item) => item.id === request.id ? { ...item, status: "COUNTER_OFFERED" } : item));
      setCounterId("");
      setCounterMessage("");
      setNotice("Counter proposal sent.");
    } catch (actionError) {
      setError(actionError instanceof Error ? actionError.message : "Could not send counter proposal.");
    } finally {
      setBusyId("");
    }
  };

  return (
    <section className="page-wrap page-section">
      <div className="page-heading"><div><p className="eyebrow">MAKE THE EXCHANGE WORK</p><h1>Exchange requests</h1><p>Review offers sent to you and respond to the other member.</p></div></div>
      {notice && <p className="status-message" role="status">{notice}</p>}
      {error && <p className="error-message" role="alert">{error}</p>}
      {loading && <p className="loading-message">Loading requests…</p>}
      {!loading && !error && requests.length === 0 && <div className="empty-results"><h2>No incoming requests</h2><p>When someone proposes an exchange, it will appear here.</p></div>}
      {!loading && requests.map((request) => <article className="match-card" key={request.id}>
        <p className="eyebrow">REQUEST FROM MEMBER {request.senderId}</p>
        <h3>Exchange proposal</h3>
        <p>{request.message || "This member would like to discuss an exchange with you."}</p>
        <p>Status: {request.status.replaceAll("_", " ")}</p>
        {request.status === "PENDING" && <div className="form-actions">
          <button type="button" disabled={busyId === request.id} onClick={() => void decide(request, "accept")}>Accept</button>
          <button type="button" className="button-muted" disabled={busyId === request.id} onClick={() => void decide(request, "reject")}>Reject</button>
          <button type="button" className="button-muted" disabled={busyId === request.id} onClick={() => { setCounterId(request.id); setCounterMessage(""); }}>Counter offer</button>
        </div>}
        {counterId === request.id && <form onSubmit={(event) => { event.preventDefault(); void counter(request); }}><label>Counter message<textarea value={counterMessage} onChange={(event) => setCounterMessage(event.target.value)} placeholder="Suggest a different exchange" /></label><button type="submit" disabled={busyId === request.id}>{busyId === request.id ? "Sending…" : "Send counter proposal"}</button></form>}
      </article>)}
    </section>
  );
}

export default ExchangeRequests;
