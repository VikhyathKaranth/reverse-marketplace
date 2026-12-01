import type { Listing } from "../services/listingService";

interface ListingCardProps {
  listing: Listing;
  onView?: (id: string) => void;
}

function ListingCard({ listing, onView }: ListingCardProps) {
  return (
    <article className="listing-card">
      <h3>{listing.title}</h3>
      <p>{listing.description}</p>
      <p>Type: {listing.listingType}</p>
      <p>Category: {listing.category}</p>
      <p>Estimated Value: {listing.estimatedValue != null ? `₹${listing.estimatedValue}` : "Not specified"}</p>
      <p>Pricing: {listing.pricingType}</p>
      <p>Location: {listing.location}</p>
      <button className="button button-dark" onClick={() => onView?.(listing.id)}>
        View details <span aria-hidden="true">→</span>
      </button>
    </article>
  );
}

export default ListingCard;
