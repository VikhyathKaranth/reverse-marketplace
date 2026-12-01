import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { deleteListing, getMyListings, type Listing } from "../services/listingService";
import { getApiErrorMessage } from "../services/api";

function MyListings() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const loadListings = async () => {
    try {
      setListings(await getMyListings());
      setError("");
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, "Could not load your listings. Check that the Node API is running."));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { void loadListings(); }, []);

  const remove = async (id: string) => {
    try {
      await deleteListing(id);
      setListings((current) => current.filter((listing) => listing.id !== id));
      setNotice("Listing removed.");
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, "Could not remove this listing."));
    }
  };

  return (
    <section className="page-wrap page-section">
      <div className="page-heading">
        <div>
          <p className="eyebrow">YOUR CORNER OF THE MARKET</p>
          <h1>My listings</h1>
          <p>Keep track of what you’re offering to the community.</p>
        </div>
        <Link className="button button-dark" to="/create-listing">
          <span aria-hidden="true">+</span> Create new listing
        </Link>
      </div>
      {notice && <p className="status-message" role="status">{notice}</p>}
      {error && <p className="error-message" role="alert">{error}</p>}
      {loading && <p className="loading-message">Loading your offers…</p>}
      {!loading && !error && listings.length === 0 && (
        <div className="empty-state">
          <span className="empty-icon" aria-hidden="true">↗</span>
          <h2>Your next exchange starts here.</h2>
          <p>You haven’t published an offer yet. Add a skill, service, or item and let people find you.</p>
          <Link className="button button-accent" to="/create-listing">
            Post your first offer <span aria-hidden="true">→</span>
          </Link>
        </div>
      )}
      {!loading && listings.length > 0 && (
        <div className="listing-grid">
          {listings.map((listing) => (
            <article className="listing-card" key={listing.id}>
              <p className="eyebrow">{listing.listingType} · {listing.category}</p>
              <h3>{listing.title}</h3>
              <p>{listing.description}</p>
              <p>{listing.location}</p>
              <div className="form-actions">
                <Link className="button button-muted" to={`/listings/${listing.id}`}>View</Link>
                <button type="button" className="button-muted" onClick={() => void remove(listing.id)}>Remove</button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default MyListings;
