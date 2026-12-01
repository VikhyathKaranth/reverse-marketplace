import { nodeApi } from "./api";

export interface Listing {
  id: string;
  userId?: number;
  ownerId?: number;
  title: string;
  description: string;
  listingType: "ITEM" | "SKILL" | "SERVICE";
  listingKind?: "OFFER" | "NEED";
  category: string;
  condition?: string;
  estimatedValue?: number;
  pricingType: "FIXED" | "NEGOTIABLE" | "BARTER" | "FREE";
  location: string;
  imageUrl?: string;
  createdAt?: string;
}

export interface ListingData {
  title: string;
  description: string;
  listingType: "ITEM" | "SKILL" | "SERVICE";
  category: string;
  condition?: string;
  estimatedValue?: number;
  pricingType: "FIXED" | "NEGOTIABLE" | "BARTER" | "FREE";
  location: string;
  imageUrl?: string;
}

// Get all listings
export const getAllListings = async () => {

  const response = await nodeApi.get<Listing[]>(
    "/marketplace/listings"
  );

  return response.data;
};

// Get listing by ID
export const getListingById = async (id: string | number) => {

  const response = await nodeApi.get<Listing>(
    `/marketplace/listings/${id}`
  );

  return response.data;
};

// Create listing
export const createListing = async (data: ListingData) => {

  const response = await nodeApi.post<Listing>(
    "/marketplace/listings",
    data
  );

  return response.data;
};

// Update listing
export const updateListing = async (
  id: string | number,
  data: Partial<ListingData>
) => {

  const response = await nodeApi.patch<Listing>(
    `/marketplace/listings/${id}`,
    data
  );

  return response.data;
};

// Delete listing
export const deleteListing = async (id: string | number) => {

  const response = await nodeApi.delete(
    `/marketplace/listings/${id}`
  );

  return response.data;
};

// Get listings created by logged-in user
export const getMyListings = async () => {

  const response = await nodeApi.get<Listing[]>(
    "/marketplace/listings/mine"
  );

  return response.data;
};
