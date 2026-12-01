import { useState, useEffect } from "react";

import {
  getAllListings,
  createListing,
  deleteListing,
  updateListing,
  type Listing,
  type ListingData
} from "../services/listingService";
import { getApiErrorMessage } from "../services/api";

const useListings = () => {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchListings = async () => {
    try {
      setLoading(true);
      setError(null);
      setListings(await getAllListings());
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, "Failed to fetch listings. Check that the Node API is running."));
    } finally {
      setLoading(false);
    }
  };

  const addListing = async (data: ListingData) => {
    const listing = await createListing(data);
    setListings((previous) => [...previous, listing]);
  };

  const removeListing = async (id: string | number) => {
    await deleteListing(id);
    setListings((previous) => previous.filter((listing) => String(listing.id) !== String(id)));
  };

  const editListing = async (id: string | number, data: ListingData) => {
    const listing = await updateListing(id, data);
    setListings((previous) => previous.map((current) => String(current.id) === String(id) ? listing : current));
  };

  useEffect(() => {
    void fetchListings();
  }, []);

  return { listings, loading, error, fetchListings, addListing, removeListing, editListing };
};

export default useListings;
