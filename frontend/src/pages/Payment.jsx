import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

export default function Payment() {
  const navigate = useNavigate();

  const [method, setMethod] = useState("COD");
  const [upiApp, setUpiApp] = useState("");
  const [upiId, setUpiId] = useState("");

  const [card, setCard] = useState({
    number: "",
    expiry: "",
    cvv: ""
  });

  // ✅ PLACE ORDER (FINAL + CORRECT FLOW)
  const placeOrder = () => {
    // 🔐 VALIDATIONS
    if (method === "UPI" && !upiId.includes("@")) {
      alert("Please enter a valid UPI ID");
      return;
    }

    if (
      method === "CARD" &&
      (!card.number || !card.expiry || !card.cvv)
    ) {
      alert("Please fill all card details");
      return;
    }

    // 🟢 GET CHECKOUT PRODUCT
    const checkoutProduct = JSON.parse(
      localStorage.getItem("checkoutProduct")
    );

    if (!checkoutProduct) {
      alert("No product found");
      return;
    }

    // 🟢 GET OLD ORDERS
    const existingOrders =
      JSON.parse(localStorage.getItem("orders")) || [];

    // 🆕 CREATE NEW ORDER
    const newOrder = {
      id: Date.now(),
      items: [checkoutProduct], // supports multiple items later
      date: new Date().toLocaleDateString(),
      status: "Placed",
      paymentMethod: method
    };

    // 🟢 SAVE ORDER
    existingOrders.push(newOrder);
    localStorage.setItem(
      "orders",
      JSON.stringify(existingOrders)
    );

    // 🧹 CLEAN TEMP DATA
    localStorage.removeItem("checkoutProduct");

    // ✅ IMPORTANT: GO TO CONGRATS PAGE
    navigate("/order-success");
  };

  return (
    <div className="page payment-page">

      {/* HEADER */}
      <div className="payment-header">
        💳 <h3>Payment</h3>
      </div>

      <div className="payment-box">

        {/* ================= UPI ================= */}
        <div
          className={`payment-option ${method === "UPI" ? "active" : ""}`}
          onClick={() => setMethod("UPI")}
        >
          📱 UPI (GPay / PhonePe / Paytm)
        </div>

        {method === "UPI" && (
          <div className="upi-section">
            <div className="upi-apps">
              {["GPay", "PhonePe", "Paytm"].map((app) => (
                <button
                  key={app}
                  className={`upi-btn ${
                    upiApp === app ? "active" : ""
                  }`}
                  onClick={() => setUpiApp(app)}
                >
                  {app}
                </button>
              ))}
            </div>

            {upiApp && (
              <input
                type="text"
                className="upi-input"
                placeholder="Enter UPI ID (eg: name@bank)"
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
              />
            )}
          </div>
        )}

        {/* ================= CARD ================= */}
        <div
          className={`payment-option ${method === "CARD" ? "active" : ""}`}
          onClick={() => setMethod("CARD")}
        >
          💳 Credit / Debit Card
        </div>

        {method === "CARD" && (
          <div className="card-form">
            <input
              type="text"
              placeholder="Card Number"
              maxLength="16"
              value={card.number}
              onChange={(e) =>
                setCard({ ...card, number: e.target.value })
              }
            />

            <div className="card-row">
              <input
                type="text"
                placeholder="MM/YY"
                maxLength="5"
                value={card.expiry}
                onChange={(e) =>
                  setCard({ ...card, expiry: e.target.value })
                }
              />
              <input
                type="password"
                placeholder="CVV"
                maxLength="3"
                value={card.cvv}
                onChange={(e) =>
                  setCard({ ...card, cvv: e.target.value })
                }
              />
            </div>
          </div>
        )}

        {/* ================= COD ================= */}
        <div
          className={`payment-option ${
            method === "COD" ? "active cod" : ""
          }`}
          onClick={() => setMethod("COD")}
        >
          🚚 Cash on Delivery
        </div>
      </div>

      {/* ================= PAY BUTTON ================= */}
      <button className="pay-btn premium" onClick={placeOrder}>
        {method === "COD" && "Place Order"}
        {method === "UPI" && `Pay using ${upiApp || "UPI"}`}
        {method === "CARD" && "Pay Securely"}
      </button>

    </div>
  );
}
