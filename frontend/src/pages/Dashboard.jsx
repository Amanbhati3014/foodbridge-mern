import { useEffect, useState } from "react";
import api from "../services/api";

export default function Dashboard() {
  const [myDonations, setMyDonations] = useState([]);
  const [received, setReceived] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingDonation, setEditingDonation] = useState(null);
  const [editForm, setEditForm] = useState({
    foodName: "",
    quantity: "",
    description: "",
    location: "",
    expiryTime: ""
  });
  const [editImage, setEditImage] = useState(null);
  const [savingId, setSavingId] = useState(null);

  useEffect(() => {
    let alive = true;

    (async () => {
      try {
        const my = await api.get("/mydonations");
        const rec = await api.get("/received");
        if (alive) {
          setMyDonations(my.data || []);
          setReceived(rec.data || []);
        }
      } catch (err) {
        console.log(err);
      } finally {
        if (alive) setLoading(false);
      }
    })();

    return () => {
      alive = false;
    };
  }, []);

  const startEdit = (donation) => {
    setEditingDonation(donation);
    setEditForm({
      foodName: donation.foodName || "",
      quantity: donation.quantity || "",
      description: donation.description || "",
      location: donation.location || "",
      expiryTime: donation.expiryTime || ""
    });
    setEditImage(null);
  };

  const submitEdit = async (event) => {
    event.preventDefault();

    if (!editingDonation || savingId === editingDonation._id) {
      return;
    }

    setSavingId(editingDonation._id);

    try {
      const formData = new FormData();
      formData.append("foodName", editForm.foodName);
      formData.append("quantity", editForm.quantity);
      formData.append("description", editForm.description);
      formData.append("location", editForm.location);
      formData.append("expiryTime", editForm.expiryTime);
      if (editImage) {
        formData.append("image", editImage);
      }

      const response = await api.patch(`/donations/${editingDonation._id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      const updatedDonation = response.data.donation;
      setMyDonations((prev) => prev.map((item) => (item._id === updatedDonation._id ? updatedDonation : item)));
      setReceived((prev) => prev.map((item) => (item._id === updatedDonation._id ? updatedDonation : item)));
      setEditingDonation(null);
      setEditImage(null);
    } catch (err) {
      console.log(err);
      alert(err.response?.data?.message || "Could not update donation");
    } finally {
      setSavingId(null);
    }
  };

  return (
    <div className="page">
      <section className="content-card">
        <span className="eyebrow">Your space</span>
        <h1>Dashboard</h1>
        <p className="subtle">See everything you donated and everything you reserved.</p>
      </section>

      {loading ? (
        <div className="empty-state">Loading dashboard...</div>
      ) : (
        <>
          <section className="content-card">
            <h2>My Donations</h2>
            {myDonations.length === 0 ? (
              <div className="empty-state">You have not donated anything yet.</div>
            ) : (
              <div className="stack-list">
                {myDonations.map((item) => (
                  <div className="mini-row" key={item._id}>
                    <strong>{item.foodName}</strong>
                    <span>{item.location || "No location"}</span>
                    <span>{item.status}</span>
                    <button className="secondary-button" type="button" onClick={() => startEdit(item)}>
                      Update
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>

          {editingDonation && (
            <section className="content-card">
              <div className="section-head">
                <div>
                  <span className="eyebrow">Edit donation</span>
                  <h2>{editingDonation.foodName}</h2>
                </div>
              </div>
              <form className="form-grid" onSubmit={submitEdit}>
                <label>
                  Food name
                  <input
                    type="text"
                    value={editForm.foodName}
                    onChange={(e) => setEditForm((prev) => ({ ...prev, foodName: e.target.value }))}
                    required
                  />
                </label>
                <label>
                  Quantity
                  <input
                    type="number"
                    min="1"
                    value={editForm.quantity}
                    onChange={(e) => setEditForm((prev) => ({ ...prev, quantity: e.target.value }))}
                    required
                  />
                </label>
                <label>
                  Location
                  <input
                    type="text"
                    value={editForm.location}
                    onChange={(e) => setEditForm((prev) => ({ ...prev, location: e.target.value }))}
                    required
                  />
                </label>
                <label>
                  Expiry time
                  <input
                    type="datetime-local"
                    value={editForm.expiryTime}
                    onChange={(e) => setEditForm((prev) => ({ ...prev, expiryTime: e.target.value }))}
                    required
                  />
                </label>
                <label>
                  Description
                  <textarea
                    value={editForm.description}
                    onChange={(e) => setEditForm((prev) => ({ ...prev, description: e.target.value }))}
                    required
                  />
                </label>
                <label>
                  Change image
                  <input type="file" accept="image/*" onChange={(e) => setEditImage(e.target.files?.[0] || null)} />
                </label>
                <div className="edit-actions">
                  <button className="primary-button" type="submit" disabled={savingId === editingDonation._id}>
                    {savingId === editingDonation._id ? "Saving..." : "Save changes"}
                  </button>
                  <button
                    className="secondary-button"
                    type="button"
                    onClick={() => {
                      setEditingDonation(null);
                      setEditImage(null);
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </section>
          )}

          <section className="content-card">
            <h2>Received Food</h2>
            {received.length === 0 ? (
              <div className="empty-state">No accepted food yet.</div>
            ) : (
              <div className="stack-list">
                {received.map((item) => (
                  <div className="mini-row" key={item._id}>
                    <strong>{item.foodName}</strong>
                    <span>{item.location || "No location"}</span>
                    <span>{item.status}</span>
                  </div>
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
}
