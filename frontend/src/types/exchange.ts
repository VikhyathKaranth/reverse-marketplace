export type ExchangeStatus =
  | "PENDING"
  | "ACCEPTED"
  | "REJECTED"
  | "COUNTER_OFFERED"
  | "COMPLETED"
  | "CANCELLED";

export type CashPayer = "SENDER" | "RECEIVER";

export type PaymentMode =
  | "CASH"
  | "UPI"
  | "BANK_TRANSFER"
  | "ONLINE";

export interface ExchangeProposal {
  id: string;
  senderId: number;
  receiverId: number;
  offeredListingId?: string;
  requestedListingId?: string;
  cashAmount?: number;
  cashPayer?: CashPayer;
  paymentMode?: PaymentMode;
  status: ExchangeStatus;
  message?: string;
  createdAt?: string;
}

export interface ExchangeProposalData {
  receiverId: number;
  offeredListingId?: string;
  requestedListingId?: string;
  cashAmount?: number;
  cashPayer?: CashPayer;
  paymentMode?: PaymentMode;
  message?: string;
}
