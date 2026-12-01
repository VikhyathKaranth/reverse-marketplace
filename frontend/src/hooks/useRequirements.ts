import { useState, useEffect } from "react";

import {
  getAllRequirements,
  createRequirement,
  deleteRequirement,
  type Requirement,
  type RequirementData
} from "../services/requirementService";

const useRequirements = () => {
  const [requirements, setRequirements] = useState<Requirement[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchRequirements = async () => {
    try {
      setLoading(true);
      setRequirements(await getAllRequirements());
    } catch (error) {
      console.error("Failed to fetch requirements", error);
    } finally {
      setLoading(false);
    }
  };

  const addRequirement = async (data: RequirementData) => {
    const requirement = await createRequirement(data);
    setRequirements((previous) => [...previous, requirement]);
  };

  const removeRequirement = async (id: string | number) => {
    await deleteRequirement(id);
    setRequirements((previous) => previous.filter((requirement) => String(requirement.id) !== String(id)));
  };

  useEffect(() => {
    void fetchRequirements();
  }, []);

  return { requirements, loading, fetchRequirements, addRequirement, removeRequirement };
};

export default useRequirements;
