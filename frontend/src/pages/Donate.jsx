import { useState } from "react";
import api from "../services/api";

export default function Donate() {
  const [foodName, setFoodName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [expiryTime, setExpiryTime] = useState("");
  const [image, setImage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();
      formData.append("foodName", foodName);
      formData.append("quantity", quantity);
      formData.append("description", description);
      formData.append("location", location);
      formData.append("expiryTime", expiryTime);
      if (image) {
        formData.append("image", image);
      }

      await api.post("/donate", formData);
      alert("Donation created");
      setFoodName("");
      setQuantity("");
      setDescription("");
      setLocation("");
      setExpiryTime("");
      setImage(null);
    } catch (err) {
      alert(err.response?.data?.message || "Failed");
    }
  };

  return (
    <div className="page auth-page">
      <section className="auth-card">
        <span className="eyebrow">Donate food</span>
        <h1>Share extra meals</h1>
        <p className="subtle">Add food details, a pickup location, and an expiry time.</p>

        <form className="form-grid" onSubmit={handleSubmit}>
          <label>
            Food Name
            <input type="text" placeholder="Food name" value={foodName} onChange={(e) => setFoodName(e.target.value)} required />
          </label>

          <label>
            Quantity
            <input type="number" min="1" placeholder="Quantity" value={quantity} onChange={(e) => setQuantity(e.target.value)} required />
          </label>

          <label>
            Description
            <textarea placeholder="Describe the food" value={description} onChange={(e) => setDescription(e.target.value)} required />
          </label>

          <label>
            Location
            <input type="text" placeholder="Area, landmark, or street" value={location} onChange={(e) => setLocation(e.target.value)} required />
          </label>

          <label>
            Expiry Time
            <input type="datetime-local" value={expiryTime} onChange={(e) => setExpiryTime(e.target.value)} required />
          </label>

          <label>
            Image
            <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} />
          </label>

          <button className="primary-button" type="submit">
            Submit Donation
          </button>
        </form>
      </section>
    </div>
  );
}
