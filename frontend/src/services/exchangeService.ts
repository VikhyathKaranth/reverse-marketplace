import { nodeApi } from "./api";

export interface ExchangeProposal {
  id: string;
  senderId: number;
  receiverId: number;
  offeredListingId?: string;
  requestedListingId?: string;
  cashAmount: number;
  cashPayer?: "SENDER" | "RECEIVER";
  paymentMode?: "CASH" | "UPI" | "BANK_TRANSFER" | "ONLINE";
  status: string;
  message?: string;
}

export interface ExchangeProposalData {
  receiverId: number;
  offeredListingId?: string;
  requestedListingId?: string;
  cashAmount?: number;
  cashPayer?: "SENDER" | "RECEIVER";
  paymentMode?: "CASH" | "UPI" | "BANK_TRANSFER" | "ONLINE";
  message?: string;
}

// Create exchange proposal
export const createExchangeProposal = async (
  data: ExchangeProposalData
) => {
  const response = await nodeApi.post<ExchangeProposal>(
    "/marketplace/exchanges",
    data
  );

  return response.data;
};

// Get incoming proposals
export const getIncomingRequests = async () => {
  const response = await nodeApi.get<ExchangeProposal[]>(
    "/marketplace/exchanges?direction=incoming"
  );

  return response.data;
};

// Get outgoing proposals
export const getOutgoingRequests = async () => {
  const response = await nodeApi.get<ExchangeProposal[]>(
    "/marketplace/exchanges?direction=outgoing"
  );

  return response.data;
};

export const withdrawExchange = async (id: string | number) => {
  const response = await nodeApi.delete(`/marketplace/exchanges/${id}`);
  return response.data;
};

// Accept proposal
export const acceptExchange = async (id: string | number) => {
  const response = await nodeApi.patch<ExchangeProposal>(
    `/marketplace/exchanges/${id}/status`,
    { status: "ACCEPTED" }
  );

  return response.data;
};

// Reject proposal
export const rejectExchange = async (id: string | number) => {
  const response = await nodeApi.patch<ExchangeProposal>(
    `/marketplace/exchanges/${id}/status`,
    { status: "REJECTED" }
  );

  return response.data;
};

// Send counteroffer
export const sendCounterOffer = async (
  id: string | number,
  data: ExchangeProposalData
) => {
  const response = await nodeApi.post<ExchangeProposal>(
    `/marketplace/exchanges/${id}/counter`,
    data
  );

  return response.data;
};

// Mark exchange as completed
export const completeExchange = async (id: string | number) => {
  const response = await nodeApi.patch<ExchangeProposal>(
    `/marketplace/exchanges/${id}/status`,
    { status: "COMPLETED" }
  );

  return response.data;
};
