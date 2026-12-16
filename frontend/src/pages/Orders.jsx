import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

export default function Orders() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);

  /* 🔁 RETURN MODAL STATES */
  const [showReturn, setShowReturn] = useState(false);
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [reason, setReason] = useState("");
  const [comment, setComment] = useState("");

  /* ================= LOAD + NORMALIZE ORDERS ================= */
  useEffect(() => {
    const saved =
      JSON.parse(localStorage.getItem("orders")) || [];

    const normalized = saved
      .map(order => {
        // ✅ NEW FORMAT
        if (Array.isArray(order?.items)) return order;

        // 🔄 OLD FORMAT SUPPORT
        if (order?.product) {
          return {
            id: order.id,
            items: [{ ...order.product, qty: 1 }],
            date: order.date || new Date().toLocaleDateString(),
            status: order.status || "Delivered"
          };
        }
        return null;
      })
      .filter(Boolean);

    setOrders(normalized);
    localStorage.setItem(
      "orders",
      JSON.stringify(normalized)
    );
  }, []);

  /* ================= REVIEW LOGIC ================= */
  const saveReview = (orderId, rating, comment) => {
    const reviews =
      JSON.parse(localStorage.getItem("reviews")) || {};

    reviews[orderId] = { rating, comment };

    localStorage.setItem(
      "reviews",
      JSON.stringify(reviews)
    );
  };

  const getReview = (orderId) => {
    const reviews =
      JSON.parse(localStorage.getItem("reviews")) || {};
    return reviews[orderId] || { rating: 0, comment: "" };
  };

  /* ================= CANCEL ORDER ================= */
  const cancelOrder = (id) => {
    const updated = orders.filter(o => o.id !== id);
    setOrders(updated);
    localStorage.setItem(
      "orders",
      JSON.stringify(updated)
    );
  };

  /* ================= RETURN ================= */
  const openReturnModal = (orderId) => {
    setSelectedOrderId(orderId);
    setReason("");
    setComment("");
    setShowReturn(true);
  };

  const submitReturn = () => {
    if (!reason) {
      alert("Please select a return reason");
      return;
    }

    const updatedOrders = orders.map(order =>
      order.id === selectedOrderId
        ? {
            ...order,
            status: "Return Requested",
            returnReason: reason,
            returnComment: comment
          }
        : order
    );

    setOrders(updatedOrders);
    localStorage.setItem(
      "orders",
      JSON.stringify(updatedOrders)
    );

    setShowReturn(false);
    alert("✅ Return request submitted!");
  };

  /* ================= EMPTY STATE ================= */
  if (orders.length === 0) {
    return (
      <div className="page orders-page">
        <h2>📦 My Orders</h2>
        <p className="empty-text">No orders found</p>
      </div>
    );
  }

  return (
    <div className="page orders-page">
      <h2 className="page-title">📦 My Orders</h2>

      {orders
        .slice()
        .reverse()
        .map(order => {
          const review = getReview(order.id);

          return (
            <div key={order.id} className="order-card">
              <p className="order-date">
                📅 Ordered on {order.date}
              </p>

              {/* PRODUCTS */}
              {order.items.map(item => (
                <div
                  key={item.id}
                  className="order-product"
                  onClick={() =>
                    navigate(`/product/${item.id}`)
                  }
                >
                  <img src={item.img} alt={item.name} />
                  <div className="order-info">
                    <h4>{item.name}</h4>
                    <p>₹{item.price}</p>
                    <p>Qty: {item.qty || 1}</p>
                    <span className="status-badge">
                      {order.status}
                    </span>
                  </div>
                </div>
              ))}

              {/* ⭐ REVIEW SECTION */}
              {(order.status === "Placed" ||
                order.status === "Delivered" ||
                order.status === "Return Requested") && (
                <div className="review-box">
                  <p className="review-title">
                    {review.rating > 0
                      ? "⭐ Your Review"
                      : "⭐ Rate this product"}
                  </p>

                  <div className="stars">
                    {[1, 2, 3, 4, 5].map(num => (
                      <span
                        key={num}
                        className={
                          num <= review.rating
                            ? "star active"
                            : "star"
                        }
                        onClick={() =>
                          saveReview(
                            order.id,
                            num,
                            review.comment
                          )
                        }
                      >
                        ★
                      </span>
                    ))}
                  </div>

                  <textarea
                    placeholder="Write a short review..."
                    value={review.comment}
                    onChange={(e) =>
                      saveReview(
                        order.id,
                        review.rating,
                        e.target.value
                      )
                    }
                  />
                </div>
              )}

              {/* ACTIONS */}
              <div className="order-actions">
                <button
                  className="track-btn"
                  onClick={() =>
                    navigate("/track-order")
                  }
                >
                  Track
                </button>

                {(order.status === "Placed" ||
                  order.status === "Delivered") && (
                  <button
                    className="return-btn"
                    onClick={() =>
                      openReturnModal(order.id)
                    }
                  >
                    Return Item
                  </button>
                )}

                {order.status === "Return Requested" && (
                  <span className="return-text">
                    🔁 Return Requested
                  </span>
                )}

                <button
                  className="cancel-btn"
                  onClick={() =>
                    cancelOrder(order.id)
                  }
                >
                  Cancel Order
                </button>
              </div>
            </div>
          );
        })}

      {/* ================= RETURN MODAL ================= */}
      {showReturn && (
        <div className="return-modal">
          <div className="return-box">
            <h3>Return Product</h3>

            {[
              "Product is damaged",
              "Wrong product received",
              "Product missing in package",
              "Quality not as expected",
              "Other"
            ].map(opt => (
              <label key={opt}>
                <input
                  type="radio"
                  value={opt}
                  checked={reason === opt}
                  onChange={(e) =>
                    setReason(e.target.value)
                  }
                />
                {opt}
              </label>
            ))}

            {reason === "Other" && (
              <textarea
                placeholder="Write your comment..."
                value={comment}
                onChange={(e) =>
                  setComment(e.target.value)
                }
              />
            )}

            <div className="return-actions">
              <button
                className="cancel-btn"
                onClick={() =>
                  setShowReturn(false)
                }
              >
                Cancel
              </button>
              <button
                className="submit-btn"
                onClick={submitReturn}
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
