import { useEffect, useState } from "react";
import api from "../services/api";
import DonationCard from "../components/DonationCard";

export default function Home() {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDonation, setSelectedDonation] = useState(null);
  const [pendingId, setPendingId] = useState(null);
  const serverUrl = (import.meta.env.VITE_API_URL || "http://localhost:5000/api").replace(/\/api$/, "");

  useEffect(() => {
    let alive = true;

    (async () => {
      try {
        const response = await api.get("/alldonations");
        if (alive) {
          setDonations(response.data.donations || response.data || []);
        }
      } catch (err) {
        console.log("API Error", err);
      } finally {
        if (alive) {
          setLoading(false);
        }
      }
    })();

    return () => {
      alive = false;
    };
  }, []);

  const handleAcceptDonation = async (item) => {
    if (!item || item.status !== "available" || pendingId === item._id) {
      return;
    }

    setPendingId(item._id);

    try {
      const response = await api.post(`/accept/${item._id}`);

      const updatedDonation = response.data.donation;
      setDonations((prev) =>
        prev.map((donation) => (donation._id === updatedDonation._id ? updatedDonation : donation))
      );
      setSelectedDonation(updatedDonation);
    } catch (err) {
      console.log("Accept error", err);
      alert(err.response?.data?.message || err.message || "Could not accept food");
    } finally {
      setPendingId(null);
    }
  };

  return (
    <div className="page">
      <section className="hero-card">
        <div>
          <span className="eyebrow">Community food sharing</span>
          <h1>Turn extra food into timely support for someone nearby.</h1>
          <p className="subtle">
            FoodBridge helps donors publish surplus meals with location and expiry time, while receivers can quickly claim what they need.
          </p>
        </div>

        <div className="hero-stats">
          <div>
            <strong>{donations.length}</strong>
            <span>Live listings</span>
          </div>
          <div>
            <strong>Fast</strong>
            <span>Pickup requests</span>
          </div>
          <div>
            <strong>Safe</strong>
            <span>Admin oversight</span>
          </div>
        </div>
      </section>

      <section className="content-card">
          <div className="section-head">
          <div>
            <span className="eyebrow">Available now</span>
            <h2>Available Foods</h2>
          </div>
        </div>

        {loading ? (
          <div className="empty-state">Loading available donations...</div>
        ) : donations.length === 0 ? (
          <div className="empty-state">No donations available right now.</div>
        ) : (
          <>
            <div className="grid">
              {donations.map((item) => (
                <DonationCard
                  key={item._id}
                  foodName={item.foodName}
                  quantity={item.quantity}
                  description={item.description}
                  location={item.location}
                  expiryTime={item.expiryTime}
                  image={item.image}
                  isActive={selectedDonation?._id === item._id}
                  status={item.status}
                  onStatusAction={() => handleAcceptDonation(item)}
                  isBusy={pendingId === item._id}
                  onSelect={() => setSelectedDonation(item)}
                />
              ))}
            </div>

            {selectedDonation && (
              <div className="detail-panel">
                <img
                  className="detail-image"
                  src={selectedDonation.image ? `${serverUrl}${selectedDonation.image}` : "https://placehold.co/800x480?text=FoodBridge"}
                  alt={selectedDonation.foodName}
                />
                <div>
                  <span className="eyebrow">Selected food</span>
                  <h3>{selectedDonation.foodName}</h3>
                </div>
                <p><strong>Quantity:</strong> {selectedDonation.quantity}</p>
                <p><strong>Location:</strong> {selectedDonation.location || "Pickup location"}</p>
                <p><strong>Description:</strong> {selectedDonation.description}</p>
                <p><strong>Expiry:</strong> {selectedDonation.expiryTime ? new Date(selectedDonation.expiryTime).toLocaleString() : "N/A"}</p>
                <p><strong>Status:</strong> {selectedDonation.status || "available"}</p>
                <button className="primary-button" type="button" onClick={() => setSelectedDonation(null)}>
                  Close
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}
