import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { createRequirement } from "../services/requirementService";
import { getApiErrorMessage } from "../services/api";

function CreateRequirement() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [requirementType, setRequirementType] = useState<"ITEM" | "SKILL" | "SERVICE">("SERVICE");
  const [location, setLocation] = useState("Remote");
  const [maxBudget, setMaxBudget] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    try {
      await createRequirement({
        title,
        description,
        category,
        requirementType,
        location,
        maxBudget: maxBudget ? Number(maxBudget) : undefined
      });
      navigate("/requirements", { state: { notice: "Your requirement has been posted." } });
    } catch (submitError) {
      setError(getApiErrorMessage(submitError, "Could not post requirement. Check that the Node API is running."));
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="page-wrap page-section">
      <div className="page-heading"><div><p className="eyebrow">SAY WHAT YOU NEED</p><h1>Post a requirement</h1><p>We’ll help the right offer find its way to you.</p></div></div>
      <form onSubmit={handleSubmit}>
        <label>What are you looking for?<input placeholder="e.g. Help with a portfolio website" value={title} onChange={(event) => setTitle(event.target.value)} required /></label>
        <label>Details<textarea placeholder="Describe what you need and what you can exchange." value={description} onChange={(event) => setDescription(event.target.value)} required /></label>
        <label>Type<select value={requirementType} onChange={(event) => setRequirementType(event.target.value as typeof requirementType)}><option value="ITEM">Item</option><option value="SKILL">Skill</option><option value="SERVICE">Service</option></select></label>
        <label>Category<input placeholder="e.g. Technology" value={category} onChange={(event) => setCategory(event.target.value)} required /></label>
        <label>Location<input value={location} onChange={(event) => setLocation(event.target.value)} required /></label>
        <label>Maximum budget (optional)<input type="number" min="0" placeholder="0" value={maxBudget} onChange={(event) => setMaxBudget(event.target.value)} /></label>
        {error && <p className="error-message" role="alert">{error}</p>}
        <button type="submit" disabled={saving}>{saving ? "Posting…" : "Post requirement"}</button>
      </form>
    </section>
  );
}

export default CreateRequirement;
