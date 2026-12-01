interface OfferCardProps {
  title: string;
  description: string;
  userName: string;
  estimatedValue?: number;
  onPropose: () => void;
  submitting?: boolean;
}

function OfferCard({
  title,
  description,
  userName,
  estimatedValue,
  onPropose,
  submitting = false
}: OfferCardProps) {

  return (
    <article className="offer-card">

      <h3>{title}</h3>

      <p>{description}</p>

      <p>Offered by: {userName}</p>

      <p>
        Estimated Value:{" "}
        {estimatedValue != null
          ? `₹${estimatedValue}`
          : "Negotiable"}
      </p>

      <button
        type="button"
        onClick={onPropose}
        disabled={submitting}
      >
        {submitting ? "Sending…" : "Send exchange proposal"}
      </button>

    </article>
  );
}

export default OfferCard;
