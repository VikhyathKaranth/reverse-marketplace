import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import ListingCard from "../components/ListingCard";
import CategoryFilter from "../components/CategoryFilter";
import SearchBar from "../components/SearchBar";
import { getAllListings } from "../services/listingService";
import { getApiErrorMessage } from "../services/api";

import type { Listing } from "../services/listingService";

function Listings() {

  const [listings, setListings] = useState<Listing[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {

    const fetchListings = async () => {

      try {

        const data = await getAllListings();

        setListings(data);

      } catch (requestError) {
        setError(getApiErrorMessage(requestError, "Unable to load listings. Check that the Node API is running."));

      } finally {

        setLoading(false);

      }

    };

    fetchListings();

  }, []);

  const filteredListings = useMemo(() => listings.filter((listing) => {
    const matchesCategory = selectedCategory === "ALL" || listing.listingType === selectedCategory;
    const query = searchTerm.trim().toLowerCase();
    const matchesSearch = !query || `${listing.title} ${listing.description} ${listing.category} ${listing.location}`.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  }), [listings, searchTerm, selectedCategory]);

  return (
    <div className="page-wrap page-section">
      <div className="page-heading">
        <div><p className="eyebrow">OFFERS FROM THE COMMUNITY</p><h1>Explore the marketplace</h1><p>Find something useful. Offer something in return.</p></div>
        <Link className="button button-dark" to="/create-listing"><span aria-hidden="true">+</span> Post an offer</Link>
      </div>

      <div className="listing-toolbar">
        <div className="search-wrap"><SearchBar searchTerm={searchTerm} onSearch={setSearchTerm} /></div>
        <CategoryFilter selectedCategory={selectedCategory as "ALL" | "ITEM" | "SKILL" | "SERVICE"} onCategoryChange={setSelectedCategory} />
      </div>

      {loading ? <p className="loading-message">Finding offers for you...</p> : null}
      {error ? <p className="error-message">{error}</p> : null}
      {!loading && !error && filteredListings.length === 0 ? <div className="empty-results"><h2>No listings found</h2><p>Try a different search, or be the first to post an offer.</p><Link className="button button-accent" to="/create-listing">Create a listing</Link></div> : null}
      {!loading && !error ? <div className="listing-grid">{filteredListings.map((listing) => <ListingCard key={listing.id} listing={listing} onView={(id) => navigate(`/listings/${id}`)} />)}</div> : null}
    </div>
  );
}

export default Listings;

