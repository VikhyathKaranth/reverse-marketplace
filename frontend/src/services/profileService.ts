import { nodeApi } from "./api";

export interface UserProfile {
  userId: number;
  id?: number;
  name: string;
  email: string;
  location: string;
  bio?: string;
  skills?: string[];
  rating?: number;
  completedExchanges?: number;
}

// Get current user's profile
export const getMyProfile = async () => {

  const response = await nodeApi.get<UserProfile>(
    "/marketplace/profile"
  );

  return response.data;
};

// Get profile by user ID
export const getUserProfile = async (id: number) => {

  const response = await nodeApi.get<UserProfile>(
    `/marketplace/profile/${id}`
  );

  return response.data;
};

// Update profile
export const updateProfile = async (
  data: Partial<UserProfile>
) => {

  const response = await nodeApi.put<UserProfile>(
    "/marketplace/profile",
    data
  );

  return response.data;
};
