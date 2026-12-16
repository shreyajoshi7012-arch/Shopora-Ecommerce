import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

export default function EditProfile() {
  const navigate = useNavigate();

  const savedProfile =
    JSON.parse(localStorage.getItem("userProfile")) || {};

  const [firstName, setFirstName] = useState(savedProfile.firstName || "");
  const [lastName, setLastName] = useState(savedProfile.lastName || "");
  const [mobile, setMobile] = useState(savedProfile.mobile || "");
  const [email, setEmail] = useState(savedProfile.email || "");

  const handleSubmit = () => {
    localStorage.setItem(
      "userProfile",
      JSON.stringify({ firstName, lastName, mobile, email })
    );
    navigate("/account");
  };

  return (
    <div className="edit-profile-page">

      {/* HEADER */}
      <div className="edit-header">
        <span className="back-btn" onClick={() => navigate(-1)}>←</span>
        <h3>Edit Profile</h3>
      </div>

      {/* FIXED PROFILE ICON */}
      <div className="edit-avatar-section">
        <div className="edit-avatar-fixed">👤</div>
      </div>

      {/* FORM */}
      <div className="edit-form">

        <label>First Name</label>
        <input
          placeholder="Enter first name"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
        />

        <label>Last Name</label>
        <input
          placeholder="Enter last name"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
        />

        <label>Mobile Number</label>
        <div className="inline-input">
          <input
            placeholder="Enter mobile number"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
          />
          <span className="update-text">Update</span>
        </div>

        <label>Email ID</label>
        <div className="inline-input">
          <input
            placeholder="Enter email id"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <span className="update-text">Update</span>
        </div>

        <button className="submit-btn" onClick={handleSubmit}>
          SUBMIT
        </button>

      </div>
    </div>
  );
}
