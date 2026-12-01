import { nodeApi } from "./api";

export interface Match {
  id: string;
  userId: number;
  userName: string;
  offeredListing: string;
  requestedListing: string;
  offerListingId: string;
  requirementListingId: string;
  receiverId: number;
  matchType: "ONE_WAY" | "MUTUAL" | "MULTI_USER";
  compatibility: number;
}

// Get all matches for logged-in user
export const getMyMatches = async () => {

  const response = await nodeApi.get<Match[]>(
    "/marketplace/matches"
  );

  return response.data;
};

// Get people who need what I offer
export const getPeopleWhoNeedMyOffers = getMyMatches;

// Get people who offer what I need
export const getPeopleWhoOfferWhatINeed = getMyMatches;

// Get mutual matches
export const getMutualMatches = getMyMatches;

// Manually trigger matching
export const findMatches = async () => {

  const response = await nodeApi.get<Match[]>(
    "/marketplace/matches"
  );

  return response.data;
};
