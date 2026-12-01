export type ListingType = "ITEM" | "SKILL" | "SERVICE";

export type PricingType =
  | "FIXED"
  | "NEGOTIABLE"
  | "BARTER"
  | "FREE";

export interface Listing {
  id: string;
  userId?: number;
  ownerId?: number;
  title: string;
  description: string;
  listingType: ListingType;
  listingKind?: "OFFER" | "NEED";
  category: string;
  condition?: string;
  estimatedValue?: number;
  pricingType: PricingType;
  location: string;
  imageUrl?: string;
  createdAt?: string;
}

export interface ListingData {
  title: string;
  description: string;
  listingType: ListingType;
  category: string;
  condition?: string;
  estimatedValue?: number;
  pricingType: PricingType;
  location: string;
  imageUrl?: string;
}
