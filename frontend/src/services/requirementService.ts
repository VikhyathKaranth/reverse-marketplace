import { nodeApi } from "./api";

export interface Requirement {
  id: string;
  ownerId?: number;
  title: string;
  description: string;
  category: string;
  requirementType: "ITEM" | "SKILL" | "SERVICE";
  maxBudget?: number;
  location: string;
}

export interface RequirementData {
  title: string;
  description: string;
  category: string;
  requirementType: "ITEM" | "SKILL" | "SERVICE";
  maxBudget?: number;
  location: string;
}

type StoredNeed = Omit<Requirement, "requirementType" | "maxBudget"> & {
  listingType: Requirement["requirementType"];
  estimatedValue?: number;
};

const mapNeed = (need: StoredNeed): Requirement => ({
  ...need,
  requirementType: need.listingType,
  maxBudget: need.estimatedValue,
});

// Get all requirements
export const getAllRequirements = async () => {
  const response = await nodeApi.get<StoredNeed[]>("/marketplace/requirements");
  return response.data.map(mapNeed);
};

// Create requirement
export const createRequirement = async (data: RequirementData) => {
  const response = await nodeApi.post<StoredNeed>("/marketplace/requirements", {
    ...data,
    listingType: data.requirementType,
    estimatedValue: data.maxBudget,
  });
  return mapNeed(response.data);
};

// Get requirement by ID
export const getRequirementById = async (id: string | number) => {
  const response = await nodeApi.get<StoredNeed>(`/marketplace/requirements/${id}`);
  return mapNeed(response.data);
};

// Update requirement
export const updateRequirement = async (id: string | number, data: Partial<RequirementData>) => {
  const response = await nodeApi.patch<StoredNeed>(`/marketplace/requirements/${id}`, {
    ...data,
    ...(data.requirementType ? { listingType: data.requirementType } : {}),
    ...(data.maxBudget !== undefined ? { estimatedValue: data.maxBudget } : {}),
  });
  return mapNeed(response.data);
};

// Delete requirement
export const deleteRequirement = async (id: string | number) => {
  const response = await nodeApi.delete(`/marketplace/requirements/${id}`);
  return response.data;
};

// Get logged-in user's requirements
export const getMyRequirements = async () => {
  const response = await nodeApi.get<StoredNeed[]>("/marketplace/requirements/mine");
  return response.data.map(mapNeed);
};
