import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { getAllRequirements, type Requirement } from "../services/requirementService";
import { getApiErrorMessage } from "../services/api";

function Requirements() {
  const [requirements, setRequirements] = useState<Requirement[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const location = useLocation();
  const notice = (location.state as { notice?: string } | null)?.notice;

  useEffect(() => {
    getAllRequirements().then(setRequirements).catch((requestError) => setError(getApiErrorMessage(requestError, "Could not load requirements. Check that the Node API is running."))).finally(() => setLoading(false));
  }, []);

  return (
    <section className="page-wrap page-section">
      <div className="page-heading">
        <div>
          <p className="eyebrow">NEEDS FROM THE COMMUNITY</p>
          <h1>Explore requirements</h1>
          <p>See what people are looking for and find a way to help.</p>
        </div>
        <Link className="button button-dark" to="/create-requirement">
          Post a need <span aria-hidden="true">+</span>
        </Link>
      </div>
      {notice && <p className="status-message" role="status">{notice}</p>}
      {loading && <p className="loading-message">Loading community needs…</p>}
      {error && <p className="error-message" role="alert">{error}</p>}
      {!loading && !error && requirements.length === 0 && (
        <div className="empty-results">
          <h2>No requirements posted yet</h2>
          <p>Be the first to share what you need.</p>
          <Link className="button button-accent" to="/create-requirement">Post a requirement</Link>
        </div>
      )}
      {!loading && !error && requirements.length > 0 && (
        <div className="listing-grid">
          {requirements.map((requirement) => (
            <article className="listing-card" key={requirement.id}>
              <p className="eyebrow">NEEDS {requirement.requirementType} · {requirement.category}</p>
              <h3>{requirement.title}</h3>
              <p>{requirement.description}</p>
              <p>{requirement.location}{requirement.maxBudget ? ` · Budget up to ₹${requirement.maxBudget}` : ""}</p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default Requirements;
