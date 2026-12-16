import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import fashionProducts from "../data/fashionProducts";
import "../App.css";

/* 🧍 BODY TYPE ICONS */
import appleIcon from "../assets/bodytypes/appleIcon.png";
import hourglassIcon from "../assets/bodytypes/hourglassIcon.png";
import pearIcon from "../assets/bodytypes/pearIcon.png";
import rectangleIcon from "../assets/bodytypes/rectangleIcon.png";

export default function Fashion() {
  const navigate = useNavigate();

  const [wishlist, setWishlist] = useState([]);
  const [selectedBodyType, setSelectedBodyType] = useState(null);
  const [search, setSearch] = useState("");

  /* ================= LOAD WISHLIST ================= */
  useEffect(() => {
    const saved =
      JSON.parse(localStorage.getItem("wishlist")) || [];
    setWishlist(saved);
  }, []);

  /* 🔔 NOTIFY ME */
  const notifyMe = (productName) => {
    alert(
      `🔔 Notification Enabled!\n\nWe’ll notify you when "${productName}" is back in stock.`
    );
  };

  /* ❤️ WISHLIST TOGGLE */
  const toggleWishlist = (product) => {
    let updated;
    if (wishlist.find(p => p.id === product.id)) {
      updated = wishlist.filter(p => p.id !== product.id);
    } else {
      updated = [...wishlist, product];
    }
    setWishlist(updated);
    localStorage.setItem("wishlist", JSON.stringify(updated));
  };

  /* 🛒 ADD TO CART */
  const addToCart = (product) => {
    const cart =
      JSON.parse(localStorage.getItem("cart")) || [];
    const existing = cart.find(p => p.id === product.id);

    if (existing) existing.qty += 1;
    else cart.push({ ...product, qty: 1 });

    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to cart 🛒");
  };

  /* ⚡ BUY NOW */
  const buyNow = (product) => {
    localStorage.setItem(
      "checkoutProduct",
      JSON.stringify({ ...product, qty: 1 })
    );
    navigate("/order-summary");
  };

  /* 🔍 SEARCH + BODY FILTER */
  const filteredProducts = fashionProducts.filter((p) => {
    const matchesSearch = p.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesBody =
      !selectedBodyType ||
      p.bodyTypes?.includes(selectedBodyType);

    return matchesSearch && matchesBody;
  });

  return (
    <div className="page product-page">

      {/* HEADER */}
      <div className="category-header">
        <h2>👗 Fashion Store</h2>
        <p>Select styles based on your body type</p>
      </div>

      {/* SEARCH BAR */}
      <div className="category-search">
        <input
          type="text"
          placeholder="Search fashion products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* BODY TYPE ICON FILTER */}
      <div className="bodytype-row icon-row">
        {[
          { type: "Pear", icon: pearIcon },
          { type: "Apple", icon: appleIcon },
          { type: "Hourglass", icon: hourglassIcon },
          { type: "Rectangle", icon: rectangleIcon }
        ].map(({ type, icon }) => (
          <button
            key={type}
            className={`bodytype-icon-btn ${
              selectedBodyType === type ? "active" : ""
            }`}
            onClick={() =>
              setSelectedBodyType(
                selectedBodyType === type ? null : type
              )
            }
          >
            <img src={icon} alt={type} />
            <span className="bodytype-label">{type}</span>
          </button>
        ))}
      </div>

      {/* PRODUCTS */}
      <div className="product-grid">
        {filteredProducts.length === 0 ? (
          <p className="empty-text">
            No matching fashion items found
          </p>
        ) : (
          filteredProducts.map((product) => {
            const isWishlisted =
              wishlist.some(p => p.id === product.id);

            return (
              <div key={product.id} className="product-card">

                {/* ❤️ WISHLIST */}
                <div
                  className={`wishlist-icon ${
                    isWishlisted ? "active" : ""
                  }`}
                  onClick={() => toggleWishlist(product)}
                >
                  ♥
                </div>

                {/* IMAGE */}
                <img
                  src={product.img}
                  alt={product.name}
                  onClick={() =>
                    navigate(`/product/${product.id}`)
                  }
                />

                {/* INFO */}
                <div className="product-info">
                  <h4>{product.name}</h4>
                  <p className="price">₹{product.price}</p>

                  {/* ✅ OUT OF STOCK LOGIC */}
                  <div className="product-actions">
                    {product.outOfStock ? (
                      <>
                        <span className="out-badge">
                          Out of Stock
                        </span>

                        <button
                          className="notify-btn"
                          onClick={() =>
                            notifyMe(product.name)
                          }
                        >
                          🔔 Notify Me
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          className="add-cart-btn"
                          onClick={() =>
                            addToCart(product)
                          }
                        >
                          Add to Cart
                        </button>

                        <button
                          className="buy-now-btn"
                          onClick={() =>
                            buyNow(product)
                          }
                        >
                          Buy Now
                        </button>
                      </>
                    )}
                  </div>
                </div>

              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
