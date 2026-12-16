import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div
      style={{
        display: "flex",
        gap: "20px",
        padding: "12px",
        backgroundColor: "#2874f0"
      }}
    >
      <Link to="/" style={{ color: "white", textDecoration: "none" }}>
        Home
      </Link>
      <Link to="/categories" style={{ color: "white", textDecoration: "none" }}>
        Categories
      </Link>
      <Link to="/cart" style={{ color: "white", textDecoration: "none" }}>
        Cart
      </Link>
      <Link to="/login" style={{ color: "white", textDecoration: "none" }}>
        Login
      </Link>
    </div>
  );
}
