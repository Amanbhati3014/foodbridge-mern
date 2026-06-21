export default function DonationCard({
  foodName,
  quantity,
  description,
  location,
  expiryTime,
  image,
  onSelect,
  isActive = false,
  status = "available",
  onStatusAction,
  isBusy = false
}) {
  const serverUrl = (import.meta.env.VITE_API_URL || "http://localhost:5000/api").replace(/\/api$/, "");
  const imageUrl = image ? `${serverUrl}${image}` : "https://placehold.co/600x400?text=FoodBridge";
  const expiryDate = expiryTime ? new Date(expiryTime) : null;
  const expiryLabel = expiryDate && !Number.isNaN(expiryDate.getTime())
    ? expiryDate.toLocaleString()
    : "N/A";

  return (
    <article
      className={`card card-compact${isActive ? " card-selected" : ""}${status === "accepted" ? " card-accepted" : ""}`}
      role="button"
      tabIndex={0}
      aria-pressed={isActive}
      onClick={onSelect}
      onKeyDown={(e) => e.key === "Enter" && onSelect?.()}
    >
      <img src={imageUrl} alt={foodName} className="card-image" />
      <div className="card-body">
        <div className="card-title-row">
          <h2>{foodName}</h2>
          <button
            type="button"
            className={`status-button ${status === "accepted" ? "status-accepted" : "status-available"}`}
            onClick={(e) => {
              e.stopPropagation();
              onStatusAction?.();
            }}
            disabled={status !== "available" || isBusy}
          >
            {status === "available" ? (isBusy ? "Saving..." : "Available") : "Accepted"}
          </button>
        </div>
        <p className="meta-row"><strong>Qty:</strong> {quantity}</p>
        <p className="meta-row"><strong>Location:</strong> {location || "Pickup location"}</p>
        <p>{description}</p>
        <p className="meta-row"><strong>Expiry:</strong> {expiryLabel}</p>
        <small className="pickup-hint">Click to view full details</small>
      </div>
    </article>
  );
}
