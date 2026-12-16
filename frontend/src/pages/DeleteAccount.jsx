import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

export default function DeleteAccount() {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");

  const handleDelete = () => {
    const confirmDelete = window.confirm(
      "This action is permanent. Do you want to continue?"
    );
    if (confirmDelete) {
      localStorage.clear();
      alert("Your account has been permanently deleted (demo).");
      navigate("/");
    }
  };

  return (
    <div className="delete-page">

      {/* Header */}
      <div className="blue-header">
        <button onClick={() => navigate(-1)}>←</button>
        <h3>Delete Account</h3>
      </div>

      {/* Form */}
      <div className="deactivate-form">

        <label>Mobile Number</label>
        <input value="+91 **********" disabled />

        <label>Password</label>
        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          className="delete-btn"
          onClick={handleDelete}
        >
          DELETE ACCOUNT
        </button>

      </div>

      {/* Warning Info */}
      <div className="deactivate-info">
        <h4>When you delete your account</h4>
        <p>Your account will be permanently removed.</p>
        <p>You will lose access to orders, wishlist & offers.</p>
        <p>Your data cannot be recovered.</p>
        <p>This action is irreversible.</p>
      </div>

    </div>
  );
}
