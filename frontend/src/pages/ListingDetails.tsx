import { useEffect, useState, type FormEvent } from "react";
import { Link, useParams } from "react-router-dom";
import { createExchangeProposal } from "../services/exchangeService";
import { getListingById, type Listing } from "../services/listingService";

function ListingDetails() {
  const { id = "" } = useParams();
  const [listing, setListing] = useState<Listing | null>(null);
  const [message, setMessage] = useState("");
  const [feedback, setFeedback] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const currentUserId = Number(localStorage.getItem("userId") || 1);

  useEffect(() => {
    getListingById(id)
      .then(setListing)
      .catch(() => setError("This listing could not be loaded."))
      .finally(() => setLoading(false));
  }, [id]);

  const handleProposal = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!listing) return;
    setSending(true);
    setError("");
    setFeedback("");
    try {
      await createExchangeProposal({
        receiverId: listing.ownerId ?? listing.userId ?? 0,
        requestedListingId: listing.id,
        message
      });
      setFeedback("Proposal sent. You can follow its status in Exchange requests.");
      setMessage("");
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Could not send proposal.");
    } finally {
      setSending(false);
    }
  };

  if (loading) return <section className="page-wrap page-section"><p>Loading listing…</p></section>;
  if (!listing) return <section className="page-wrap page-section"><h1>Listing not found</h1><p>{error}</p><Link to="/listings">Back to explore</Link></section>;

  const isOwner = (listing.ownerId ?? listing.userId) === currentUserId;

  return (
    <section className="page-wrap page-section">
      <Link to="/listings" className="back-link">← Back to explore</Link>
      <div className="page-heading"><div><p className="eyebrow">{listing.listingType} · {listing.category}</p><h1>{listing.title}</h1><p>{listing.location}</p></div></div>
      <article className="listing-card listing-detail">
        <p>{listing.description}</p>
        <p>Exchange terms: {listing.pricingType}</p>
        {listing.estimatedValue != null && <p>Estimated value: ₹{listing.estimatedValue}</p>}
      </article>
      {isOwner ? <p className="status-message">This is your listing. Other members can send you a proposal.</p> : (
        <form onSubmit={handleProposal}>
          <label>Message to the listing owner<textarea placeholder="Introduce yourself and suggest an exchange." value={message} onChange={(event) => setMessage(event.target.value)} required /></label>
          {feedback && <p className="status-message" role="status">{feedback}</p>}
          {error && <p className="error-message" role="alert">{error}</p>}
          <button type="submit" disabled={sending}>{sending ? "Sending…" : "Send exchange proposal"}</button>
        </form>
      )}
    </section>
  );
}

export default ListingDetails;
