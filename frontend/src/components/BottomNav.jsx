import { Link, useLocation } from "react-router-dom";
import "../App.css";

export default function BottomNav() {
  const location = useLocation();

  return (
    <div className="bottom-nav">
      <Link
        to="/"
        className={`nav-item ${location.pathname === "/" ? "active" : ""}`}
      >
        <span className="nav-icon">🏠</span>
        <span>Home</span>
      </Link>

      <Link
        to="/categories"
        className={`nav-item ${
          location.pathname === "/categories" ? "active" : ""
        }`}
      >
        <span className="nav-icon">🔲</span>
        <span>Categories</span>
      </Link>

      <Link
        to="/account"
        className={`nav-item ${
          location.pathname === "/account" ? "active" : ""
        }`}
      >
        <span className="nav-icon">👤</span>
        <span>Account</span>
      </Link>

      <Link
        to="/cart"
        className={`nav-item ${
          location.pathname === "/cart" ? "active" : ""
        }`}
      >
        <span className="nav-icon">🛒</span>
        <span>Cart</span>
      </Link>
    </div>
  );
}
