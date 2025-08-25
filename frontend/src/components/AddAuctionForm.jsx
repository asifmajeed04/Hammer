import { useState } from "react";
import { useNavigate } from "react-router-dom";
import './Add.css'

function AddAuctionForm() {
  const [form, setForm] = useState({
    name: "",
    description: "",
    startingPrice: "",
    image: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async(e) => {
    e.preventDefault();
    try {
    const response = await fetch("http://localhost:5000/list", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });
    const data = await response.json();

    if (response.ok) {
      alert("Auction item added successfully ✅");
      navigate("/"); // back to dashboard
    } else {
      alert(data.message || "Something went wrong");
    }
  } catch (error) {
    console.error("Error submitting form:", error);
    alert("Failed to connect to server ❌");
  }
    // TODO: send to backend
    navigate("/user"); // go back to dashboard after submission
  };

  return (
    <>
    <div className="headd">
      <h2>ADD NEW AUCTION ITEM</h2></div>
      <div className="form-page">
      <form className="auction-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
        />
        <input
          type="text"
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
        />
        <input
          type="number"
          name="startingPrice"
          placeholder="Starting Price"
          value={form.startingPrice}
          onChange={handleChange}
        />
        <input
          type="text"
          name="image"
          placeholder="Image URL"
          value={form.image}
          onChange={handleChange}
        />
        <div className="form-buttons">
          <button type="submit" className="btn-submit">Add Item</button>
          <button type="button" className="btn-cancel" onClick={() => navigate("/")}>
            Cancel
          </button>
        </div>
      </form>
    </div>
    </>
  );
}

export default AddAuctionForm;
