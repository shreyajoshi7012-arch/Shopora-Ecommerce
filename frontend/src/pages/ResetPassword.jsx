import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

export default function ResetPassword() {
  const navigate = useNavigate();
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");

  const handleSetPassword = () => {
    if (newPass !== confirmPass) {
      alert("Passwords do not match");
      return;
    }
    alert("Password updated successfully (demo)");
    navigate(-1);
  };

  return (
    <div className="reset-page">

      {/* Header */}
      <div className="blue-header">
        <button onClick={() => navigate(-1)}>←</button>
        <h3>Set New Password</h3>
      </div>

      {/* Form */}
      <div className="deactivate-form">

        <label>New Password</label>
        <input
          type="password"
          placeholder="New password"
          value={newPass}
          onChange={(e) => setNewPass(e.target.value)}
        />

        <label>Confirm Password</label>
        <input
          type="password"
          placeholder="Confirm password"
          value={confirmPass}
          onChange={(e) => setConfirmPass(e.target.value)}
        />

        <button className="confirm-btn" onClick={handleSetPassword}>
          SET PASSWORD
        </button>

      </div>

    </div>
  );
}
