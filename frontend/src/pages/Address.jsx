import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

export default function Address() {
  const navigate = useNavigate();

  const savedAddress =
    JSON.parse(localStorage.getItem("userAddress")) || {};

  const [name, setName] = useState(savedAddress.name || "");
  const [street1, setStreet1] = useState(savedAddress.street1 || "");
  const [street2, setStreet2] = useState(savedAddress.street2 || "");
  const [city, setCity] = useState(savedAddress.city || "");
  const [zip, setZip] = useState(savedAddress.zip || "");
  const [country, setCountry] = useState(savedAddress.country || "");
  const [state, setState] = useState(savedAddress.state || "");

  const handleSave = () => {
    localStorage.setItem(
      "userAddress",
      JSON.stringify({
        name,
        street1,
        street2,
        city,
        zip,
        country,
        state
      })
    );
    navigate("/account");
  };

  return (
    <div className="address-page">

      {/* HEADER */}
      <div className="address-header">
        <button className="back-btn-address" onClick={() => navigate(-1)}>
          ← Back
        </button>
        <h3>Add Address</h3>
      </div>

      {/* FORM */}
      <div className="address-form">

        <label>Name</label>
        <input
          placeholder="Full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <label>Street and Number</label>
        <input
          placeholder="House no, Street"
          value={street1}
          onChange={(e) => setStreet1(e.target.value)}
        />

        <label>Street 2</label>
        <input
          placeholder="Apartment, landmark"
          value={street2}
          onChange={(e) => setStreet2(e.target.value)}
        />

        <div className="two-column">
          <div>
            <label>City</label>
            <input
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
          </div>

          <div>
            <label>Zip Code</label>
            <input
              value={zip}
              onChange={(e) => setZip(e.target.value)}
            />
          </div>
        </div>

        <div className="two-column">
          <div>
            <label>Country</label>
            <select
              value={country}
              onChange={(e) => setCountry(e.target.value)}
            >
              <option value="">Select Country</option>
              <option value="India">India</option>
              <option value="United States">United States</option>
              <option value="United Kingdom">United Kingdom</option>
              <option value="Canada">Canada</option>
            </select>
          </div>

          <div>
            <label>State / Province</label>
            <select
              value={state}
              onChange={(e) => setState(e.target.value)}
            >
              <option value="">Select State</option>
              <option value="Maharashtra">Maharashtra</option>
              <option value="Delhi">Delhi</option>
              <option value="Karnataka">Karnataka</option>
              <option value="Tamil Nadu">Tamil Nadu</option>
            </select>
          </div>
        </div>

        <button className="address-save-btn" onClick={handleSave}>
          Add →
        </button>

      </div>
    </div>
  );
}
