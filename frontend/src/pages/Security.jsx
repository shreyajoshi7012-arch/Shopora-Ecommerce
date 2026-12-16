import { useNavigate } from "react-router-dom";
import "../App.css";

export default function Security() {
  const navigate = useNavigate();

  return (
    <div className="security-page">

      {/* Header */}
      <div className="security-header">
        <button onClick={() => navigate(-1)}>←</button>
        <h3>Security</h3>
      </div>

      {/* Options */}
      <div className="security-options">

        {/* ✅ DEACTIVATE → NAVIGATES TO DEACTIVATE PAGE */}
        <div
          className="security-card"
          onClick={() => navigate("/deactivate-account")}
        >
          <h4>Deactivate My Account</h4>
          <p>Temporarily disable your account</p>
        </div>

        {/* ✅ DELETE → NAVIGATES TO DELETE PAGE */}
        <div
          className="security-card danger"
          onClick={() => navigate("/delete-account")}
        >
          <h4>Delete My Account</h4>
          <p>Permanently remove your account</p>
        </div>

      </div>
    </div>
  );
}
