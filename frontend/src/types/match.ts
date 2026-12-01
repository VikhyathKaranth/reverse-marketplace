
import type { Listing } from "./listing";

export type MatchType =
  | "ONE_WAY"
  | "MUTUAL"
  | "MULTI_USER";

export interface Match {
  id: number;
  userId: number;
  userName: string;
  offeredListing: Listing;
  requestedListing?: Listing;
  matchType: MatchType;
  compatibility: number;
  description?: string;
  createdAt?: string;
}
