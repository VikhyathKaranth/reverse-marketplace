import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createListing } from "../services/listingService";
import { getApiErrorMessage } from "../services/api";

function CreateListing() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [listingType, setListingType] = useState<"ITEM" | "SKILL" | "SERVICE">("ITEM");
  const [category, setCategory] = useState("");
  const [estimatedValue, setEstimatedValue] = useState("");
  const [pricingType, setPricingType] = useState<"FIXED" | "NEGOTIABLE" | "BARTER" | "FREE">("NEGOTIABLE");
  const [location, setLocation] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [requiresLogin, setRequiresLogin] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    setRequiresLogin(false);
    try {
      await createListing({
        title,
        description,
        listingType,
        category,
        estimatedValue: estimatedValue ? Number(estimatedValue) : undefined,
        pricingType,
        location
      });
      navigate("/my-listings", { state: { notice: "Your listing is live." } });
    } catch (submitError) {
      const message = getApiErrorMessage(submitError, "Could not publish listing. Check that the Node API is running.");
      const needsLogin = message.toLowerCase().includes("authentication required");
      setRequiresLogin(needsLogin);
      setError(needsLogin ? "Sign in or create an account before publishing a listing." : message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="page-wrap page-section">
      <div className="page-heading">
        <div>
          <p className="eyebrow">PUT YOUR OFFER OUT THERE</p>
          <h1>Create a listing</h1>
          <p>Tell the community what you can offer.</p>
        </div>
      </div>
      <form onSubmit={handleSubmit}>
        <label>
          Title
          <input placeholder="e.g. Java tutoring" value={title} onChange={(event) => setTitle(event.target.value)} required />
        </label>
        <label>
          Description
          <textarea placeholder="What can you offer? Include useful details." value={description} onChange={(event) => setDescription(event.target.value)} required />
        </label>
        <label>
          Offer type
          <select value={listingType} onChange={(event) => setListingType(event.target.value as typeof listingType)}>
            <option value="ITEM">Item</option>
            <option value="SKILL">Skill</option>
            <option value="SERVICE">Service</option>
          </select>
        </label>
        <label>
          Category
          <input placeholder="e.g. Technology" value={category} onChange={(event) => setCategory(event.target.value)} required />
        </label>
        <label>
          Estimated value (optional)
          <input type="number" placeholder="0" value={estimatedValue} onChange={(event) => setEstimatedValue(event.target.value)} min="0" />
        </label>
        <label>
          Exchange terms
          <select value={pricingType} onChange={(event) => setPricingType(event.target.value as typeof pricingType)}>
            <option value="FIXED">Fixed price</option>
            <option value="NEGOTIABLE">Negotiable</option>
            <option value="BARTER">Open to barter</option>
            <option value="FREE">Free</option>
          </select>
        </label>
        <label>
          Location
          <input placeholder="Remote or your city" value={location} onChange={(event) => setLocation(event.target.value)} required />
        </label>
        {error && <p className="error-message" role="alert">{error}{requiresLogin && <> <Link to="/login">Sign in</Link> or <Link to="/register">register</Link>.</>}</p>}
        <button type="submit" disabled={saving}>{saving ? "Publishing…" : "Publish listing"}</button>
      </form>
    </section>
  );
}

export default CreateListing;
