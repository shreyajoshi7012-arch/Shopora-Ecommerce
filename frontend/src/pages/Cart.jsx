import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

export default function Cart() {
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(savedCart);
  }, []);

  // ✅ EMPTY CART UI
  if (cart.length === 0) {
    return (
      <div className="page cart-page empty-cart">
        <h2 className="cart-title">My Cart</h2>

        <div className="empty-cart-content">
          <div className="cart-illustration">🛒</div>

          <h3>Your cart is empty!</h3>
          <p>Add items to it now</p>

          <button
            className="shop-now-btn"
            onClick={() => navigate("/")}
          >
            Shop now
          </button>
        </div>
      </div>
    );
  }

  // ✅ CART WITH ITEMS (UNCHANGED LOGIC)
  return (
    <div className="page cart-page">
      <h2 className="cart-title">My Cart</h2>

      {cart.map((item, i) => (
        <div key={i} className="cart-card">
          <img src={item.img} alt={item.name} />

          <div className="cart-info">
            <h4>{item.name}</h4>
            <p>₹{item.price}</p>
            <p>Qty: {item.qty}</p>
          </div>
        </div>
      ))}

      <button
        className="buy-btn"
        onClick={() => navigate("/order-summary")}
      >
        Proceed to Checkout
      </button>
    </div>
  );
}
