
export type RequirementType = "ITEM" | "SKILL" | "SERVICE";

export interface Requirement {
  id: number;
  userId?: number;
  title: string;
  description: string;
  category: string;
  requirementType: RequirementType;
  maxBudget?: number;
  location: string;
  createdAt?: string;
}

export interface RequirementData {
  title: string;
  description: string;
  category: string;
  requirementType: RequirementType;
  maxBudget?: number;
  location: string;
}
