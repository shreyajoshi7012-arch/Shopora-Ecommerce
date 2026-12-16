import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

export default function DeactivateAccount() {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");

  return (
    <div className="deactivate-page">

      {/* Header */}
      <div className="blue-header">
        <button onClick={() => navigate(-1)}>←</button>
        <h3>Deactivate Account</h3>
      </div>

      {/* Form */}
      <div className="deactivate-form">

        <label>Mobile Number</label>
        <input value="+91 **********" disabled />

        <label>Password</label>
        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="confirm-btn">
          CONFIRM DEACTIVATION
        </button>

        <button
          className="forgot-btn"
          onClick={() => navigate("/reset-password")}
        >
          Forgot Password?
        </button>

      </div>

      {/* Info Section */}
      <div className="deactivate-info">
        <h4>When you deactivate the account</h4>
        <p>We will miss you.</p>
        <p>You won’t be able to access your Wishlist.</p>
        <p>You will not get updates about latest offers.</p>
        <p>You will need to enter details again while checkout.</p>
        <p>You won’t be able to check past orders.</p>

        <h4>How do I reactivate my account?</h4>
        <p>
          Simply contact us to reactivate your account.
          Your data will be restored with default settings.
        </p>
      </div>

    </div>
  );
}
