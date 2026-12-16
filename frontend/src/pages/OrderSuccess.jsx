import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

export default function OrderSuccess() {
  const navigate = useNavigate();

  useEffect(() => {
    /* ================= GET CHECKOUT PRODUCT ================= */
    const product = JSON.parse(
      localStorage.getItem("checkoutProduct")
    );

    const existingOrders =
      JSON.parse(localStorage.getItem("orders")) || [];

    /* ================= FIX OLD ORDERS STATUS ================= */
    const updatedOrders = existingOrders.map(order => ({
      ...order,
      status: "Delivered" // ✅ FORCE DELIVERED
    }));

    /* ================= ADD NEW ORDER ================= */
    if (product) {
      const newOrder = {
        id: Date.now(), // unique order id
        items: [
          {
            ...product,
            qty: product.qty || 1
          }
        ],
        date: new Date().toLocaleDateString(),
        status: "Delivered" // ✅ IMPORTANT
      };

      updatedOrders.push(newOrder);
    }

    /* ================= SAVE ORDERS ================= */
    localStorage.setItem(
      "orders",
      JSON.stringify(updatedOrders)
    );

    /* ================= CLEAR CART ================= */
    localStorage.removeItem("cart");
    localStorage.removeItem("checkoutProduct");

  }, []);

  return (
    <div className="page success-page">
      <div className="success-box">
        <h1>🎉 Congratulations!</h1>
        <p>Your order has been placed successfully.</p>
        <p>
          Thank you for shopping with <b>Shopora</b> 💖
        </p>

        {/* VIEW ORDERS */}
        <button
          className="success-btn"
          onClick={() => navigate("/orders")}
        >
          View My Orders
        </button>

        {/* CONTINUE SHOPPING */}
        <button
          className="home-btn outline"
          onClick={() => navigate("/")}
        >
          Continue Shopping
        </button>
      </div>
    </div>
  );
}
