import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

export default function OrderSummary() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]); // ✅ MULTIPLE PRODUCTS
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState("Name");
  const [address, setAddress] = useState("Address");

  /* ================= LOAD PRODUCTS ================= */
  useEffect(() => {
    // 1️⃣ BUY NOW FLOW
    const directProduct = JSON.parse(
      localStorage.getItem("checkoutProduct")
    );

    if (directProduct) {
      setProducts([{ ...directProduct }]);
      return;
    }

    // 2️⃣ CART CHECKOUT FLOW (MULTIPLE PRODUCTS)
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (cart.length > 0) {
      setProducts(cart);
    }
  }, []);

  /* ================= LOAD ADDRESS ================= */
  useEffect(() => {
    const savedAddress = JSON.parse(
      localStorage.getItem("deliveryAddress")
    );
    if (savedAddress) {
      setName(savedAddress.name);
      setAddress(savedAddress.address);
    }
  }, []);

  /* ❌ SAFETY CHECK */
  if (products.length === 0) {
    return (
      <div className="page">
        <h3>No product selected</h3>
      </div>
    );
  }

  /* ================= PRICING ================= */
  const total = products.reduce(
    (sum, p) => sum + p.price * (p.qty || 1),
    0
  );

  const voucher =
    JSON.parse(localStorage.getItem("appliedCoupon")) || null;

  const discount = voucher?.value || 0;
  const finalTotal = Math.max(total - discount, 0);

  return (
    <div className="page order-summary-page">

      {/* HEADER */}
      <div className="order-header">
        <button onClick={() => navigate(-1)}>←</button>
        <h3>Order Summary</h3>
      </div>

      {/* ADDRESS */}
      <div className="order-card">
        <div className="order-row">
          <div>
            <p className="label">Deliver to:</p>

            {editing ? (
              <>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                <textarea
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                />
              </>
            ) : (
              <>
                <p className="name">
                  {name} <span className="home-tag">HOME</span>
                </p>
                <p className="address">{address}</p>
              </>
            )}
          </div>

          <button
            className="change-btn"
            onClick={() => {
              if (editing) {
                localStorage.setItem(
                  "deliveryAddress",
                  JSON.stringify({ name, address })
                );
              }
              setEditing(!editing);
            }}
          >
            {editing ? "Save" : "Change"}
          </button>
        </div>
      </div>

      {/* ================= PRODUCTS LIST ================= */}
      {products.map((product) => (
        <div key={product.id} className="order-card product-summary">
          <img src={product.img} alt={product.name} />

          <div className="product-info">
            <h4>{product.name}</h4>

            {product.size && (
              <p className="size">Size: {product.size}</p>
            )}

            <p className="price">
              ₹{product.price} × {product.qty || 1}
            </p>

            <p className="delivery">Delivery by Feb 14</p>
          </div>
        </div>
      ))}

      {/* ================= SUMMARY ================= */}
      <div className="order-summary-bottom">

        <div
          className="summary-row voucher-row"
          onClick={() => navigate("/coupons")}
        >
          <span>🎟️ Voucher</span>
          <span className="voucher-link">
            {voucher ? `-₹${discount}` : "Apply Coupon ›"}
          </span>
        </div>

        <div className="summary-total">
          Total: ₹{finalTotal}
        </div>

        <button
          className="continue-btn"
          onClick={() => navigate("/payment")}
        >
          Continue →
        </button>

      </div>
    </div>
  );
}
