import { useEffect, useState } from "react";
import api from "../services/api";

export default function Admin() {
  const [stats, setStats] = useState(null);
  const [view, setView] = useState("overview");
  const [items, setItems] = useState([]);
  const [loadingItems, setLoadingItems] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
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
        const res = await api.get("/admin/dashboard");
        if (alive) setStats(res.data);
      } catch (err) {
        console.log(err);
      }
    })();

    return () => {
      alive = false;
    };
  }, []);

  const loadView = async (nextView) => {
    setView(nextView);
    setLoadingItems(true);

    try {
      if (nextView === "users") {
        const res = await api.get("/admin/users");
        setItems(res.data.users || []);
      } else {
        const res = await api.get("/admin/donations");
        const donations = res.data.donations || [];
        if (nextView === "available") {
          setItems(donations.filter((d) => d.status === "available"));
        } else if (nextView === "accepted") {
          setItems(donations.filter((d) => d.status === "accepted"));
        } else {
          setItems(donations);
        }
      }
    } catch (err) {
      console.log(err);
      setItems([]);
    } finally {
      setLoadingItems(false);
    }
  };

  const removeDonation = async (donation) => {
    if (!donation || deletingId === donation._id) {
      return;
    }

    const confirmed = window.confirm(`Delete "${donation.foodName}"?`);
    if (!confirmed) {
      return;
    }

    setDeletingId(donation._id);

    try {
      await api.delete(`/admin/donations/${donation._id}`);
      setItems((prev) => prev.filter((item) => item._id !== donation._id));
      setStats((prev) =>
        prev
          ? {
              ...prev,
              donations: Math.max(0, prev.donations - 1),
              available: donation.status === "available" ? Math.max(0, prev.available - 1) : prev.available,
              accepted: donation.status === "accepted" ? Math.max(0, prev.accepted - 1) : prev.accepted
            }
          : prev
      );
    } catch (err) {
      console.log(err);
      alert(err.response?.data?.message || "Could not delete donation");
    } finally {
      setDeletingId(null);
    }
  };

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
      setItems((prev) => prev.map((item) => (item._id === updatedDonation._id ? updatedDonation : item)));
      setEditingDonation(null);
      setEditImage(null);
    } catch (err) {
      console.log(err);
      alert(err.response?.data?.message || "Could not update donation");
    } finally {
      setSavingId(null);
    }
  };

  if (!stats) {
    return <div className="empty-state">Loading admin dashboard...</div>;
  }

  return (
    <div className="page">
      <section className="content-card">
        <span className="eyebrow">Admin control</span>
        <h1>Admin Dashboard</h1>
        <p className="subtle">Click a tile to inspect users or donations in detail.</p>
      </section>

      <section className="stats-grid">
        <button className="stat-tile" type="button" onClick={() => loadView("users")}>
          <span>Total Users</span>
          <strong>{stats.users}</strong>
        </button>
        <button className="stat-tile" type="button" onClick={() => loadView("donations")}>
          <span>Total Foods</span>
          <strong>{stats.donations}</strong>
        </button>
        <button className="stat-tile" type="button" onClick={() => loadView("available")}>
          <span>Available Foods</span>
          <strong>{stats.available}</strong>
        </button>
        <button className="stat-tile" type="button" onClick={() => loadView("accepted")}>
          <span>Accepted Foods</span>
          <strong>{stats.accepted}</strong>
        </button>
      </section>

      <section className="content-card">
        <div className="section-head">
          <div>
            <span className="eyebrow">Details</span>
            <h2>
              {view === "users" ? "All Users" : view === "available" ? "Available Foods" : view === "accepted" ? "Accepted Foods" : view === "donations" ? "All Foods" : "Overview"}
            </h2>
          </div>
        </div>

        {view === "overview" ? (
          <div className="empty-state">Choose a tile above to see the full list.</div>
        ) : loadingItems ? (
          <div className="empty-state">Loading records...</div>
        ) : items.length === 0 ? (
          <div className="empty-state">No records found.</div>
        ) : view === "users" ? (
          <div className="stack-list">
            {items.map((user) => (
              <div className="mini-row" key={user._id}>
                <strong>{user.name}</strong>
                <span>{user.email}</span>
                <span>{user.role}</span>
              </div>
            ))}
          </div>
        ) : (
          <>
            <div className="stack-list">
              {items.map((donation) => (
                <div className="mini-row" key={donation._id}>
                  <strong>{donation.foodName}</strong>
                  <span>{donation.location || "No location"}</span>
                  <span>{donation.status}</span>
                  <div className="row-actions">
                    <button className="secondary-button" type="button" onClick={() => startEdit(donation)}>
                      Update
                    </button>
                    <button
                      className="danger-button"
                      type="button"
                      onClick={() => removeDonation(donation)}
                      disabled={deletingId === donation._id}
                    >
                      {deletingId === donation._id ? "Deleting..." : "Delete"}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {editingDonation && (
              <div className="detail-panel">
                <div>
                  <span className="eyebrow">Edit donation</span>
                  <h3>{editingDonation.foodName}</h3>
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
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}
