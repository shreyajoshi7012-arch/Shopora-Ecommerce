import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import makeupProducts from "../data/makeupProducts";
import "../App.css";

export default function Makeup() {
  const navigate = useNavigate();

  const [selectedTone, setSelectedTone] = useState(null);
  const [wishlist, setWishlist] = useState([]);

  /* 🔍 SEARCH STATE */
  const [search, setSearch] = useState("");

  useEffect(() => {
    const saved =
      JSON.parse(localStorage.getItem("wishlist")) || [];
    setWishlist(saved);
  }, []);

  /* 🎨 SKIN TONES */
  const skinTones = [
    { name: "Alabaster", color: "#f7e7ce" },
    { name: "Ivory", color: "#f3e5c0" },
    { name: "Porcelain", color: "#f5e1c8" },
    { name: "Cream", color: "#f6e0b5" },
    { name: "Beige", color: "#e8d3b0" },
    { name: "Sand", color: "#e2caa0" },
    { name: "Taupe", color: "#c2a27c" },
    { name: "Khaki", color: "#b2956b" },
    { name: "Honey", color: "#d2a561" },
    { name: "Caramel", color: "#b37a42" },
    { name: "Bronze", color: "#b07a45" },
    { name: "Copper", color: "#9c4f22" },
    { name: "Hazel", color: "#a67c52" },
    { name: "Coffee", color: "#8b5a2b" },
    { name: "Chocolate", color: "#5a2e14" },
    { name: "Mahogany", color: "#4a1f0f" },
    { name: "Espresso", color: "#1e0f08" },
    { name: "Walnut", color: "#5c3a1e" },
    { name: "Chestnut", color: "#6b3f26" },
    { name: "Umber", color: "#5a3a29" }
  ];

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

  /* 🔍 FILTER BY SEARCH + SKIN TONE */
  const filteredProducts = makeupProducts.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(search.toLowerCase());

    const matchesTone = selectedTone
      ? p.skinTones?.includes(selectedTone) ||
        p.skinTones?.includes("ALL")
      : true;

    return matchesSearch && matchesTone;
  });

  return (
    <div className="page product-page makeup-page">

      {/* HEADER */}
      <div className="category-header">
        <h2>💄 Makeup Store</h2>
        <p>Select your skin tone to find perfect makeup</p>
      </div>

      {/* 🔍 SEARCH BAR */}
      <div className="category-search">
        <input
          type="text"
          placeholder="Search makeup products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* 🎨 SKIN TONE FILTER */}
      <div className="tone-row">
        {skinTones.map((tone) => (
          <div
            key={tone.name}
            className={`tone-chip ${
              selectedTone === tone.name ? "active" : ""
            }`}
            onClick={() =>
              setSelectedTone(
                selectedTone === tone.name ? null : tone.name
              )
            }
          >
            <span
              className="tone-dot"
              style={{ backgroundColor: tone.color }}
            ></span>
            {tone.name}
          </div>
        ))}
      </div>

      {/* PRODUCTS */}
      <div className="product-grid">
        {filteredProducts.length === 0 ? (
          <p className="empty-text">
            No makeup products found
          </p>
        ) : (
          filteredProducts.map((product) => {
            const isWishlisted = wishlist.some(
              p => p.id === product.id
            );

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

                  <div className="product-actions">
                    <button
                      className="add-cart-btn"
                      onClick={() => addToCart(product)}
                    >
                      Add to Cart
                    </button>

                    <button
                      className="buy-now-btn"
                      onClick={() => buyNow(product)}
                    >
                      Buy Now
                    </button>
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
