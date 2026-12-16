import { useNavigate } from "react-router-dom";
import "../App.css";

export default function Account() {
  const navigate = useNavigate();

  const user =
    JSON.parse(localStorage.getItem("userProfile")) || {};

  return (
    <div className="page account-page">

      {/* ================= PROFILE ================= */}
      <div className="account-profile">
        <div className="profile-avatar">👤</div>
        <div>
          <h3>
            {user.firstName || "Your"}{" "}
            {user.lastName || "Name"}
          </h3>
          <p>{user.mobile || "Mobile not added"}</p>
          <p>{user.email || "Email not added"}</p>
        </div>
      </div>

      {/* ================= QUICK ACTIONS ================= */}
      <div className="account-actions">

        {/* ✅ ORDERS QUICK ACTION (ADDED & WORKING) */}
        <div
          className="action-card"
          onClick={() => navigate("/orders")}
        >
          📦<span>Orders</span>
        </div>

        {/* ✅ WISHLIST QUICK ACTION */}
        <div
          className="action-card"
          onClick={() => navigate("/wishlist")}
        >
          ❤️<span>Wishlist</span>
        </div>

        {/* COUPONS */}
        <div
          className="action-card"
          onClick={() => navigate("/coupons")}
        >
          🏷️<span>Coupons</span>
        </div>

        {/* ✅ HELP QUICK ACTION */}
        <div
          className="action-card"
          onClick={() => navigate("/help")}
        >
          🎧<span>Help</span>
        </div>

      </div>

      {/* ================= SETTINGS LIST ================= */}
      <div className="account-list">

        <div className="account-item" onClick={() => navigate("/edit-profile")}>
          👤 Edit Profile <span>›</span>
        </div>

        <div className="account-item" onClick={() => navigate("/address")}>
          📍 Address <span>›</span>
        </div>

       

        <div className="account-item" onClick={() => navigate("/language")}>
          🌐 Language <span>›</span>
        </div>

        <div className="account-item" onClick={() => navigate("/wallet")}>
          👛 My Wallet <span>›</span>
        </div>

        <div className="account-item" onClick={() => navigate("/security")}>
          🔒 Security <span>›</span>
        </div>

        <div className="account-item logout">
          🚪 Logout
        </div>

      </div>

    </div>
  );
}
