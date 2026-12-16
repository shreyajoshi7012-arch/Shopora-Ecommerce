import { useNavigate } from "react-router-dom";
import { useState } from "react";
import footwearProducts from "../data/footwearProducts";
import "../App.css";

export default function Footwear() {
  const navigate = useNavigate();

  /* 🔍 SEARCH STATE */
  const [search, setSearch] = useState("");

  /* 🔍 FILTER PRODUCTS */
  const filteredProducts = footwearProducts.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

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

  /* ❤️ TOGGLE WISHLIST */
  const toggleWishlist = (product) => {
    let wishlist =
      JSON.parse(localStorage.getItem("wishlist")) || [];

    const exists = wishlist.find(p => p.id === product.id);

    if (exists) {
      wishlist = wishlist.filter(p => p.id !== product.id);
    } else {
      wishlist.push(product);
    }

    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  };

  const isWishlisted = (id) => {
    const wishlist =
      JSON.parse(localStorage.getItem("wishlist")) || [];
    return wishlist.some(p => p.id === id);
  };

  /* ⚡ BUY NOW */
  const buyNow = (product) => {
    localStorage.setItem(
      "checkoutProduct",
      JSON.stringify({ ...product, qty: 1 })
    );
    navigate("/order-summary");
  };

  return (
    <div className="page product-page">

      {/* HEADER */}
      <div className="category-header">
        <h2>👠 Footwear Store</h2>
        <p>Comfortable & trendy footwear for daily wear</p>
      </div>

      {/* 🔍 SEARCH BAR */}
      <div className="category-search">
        <input
          type="text"
          placeholder="Search footwear..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* PRODUCTS GRID */}
      <div className="product-grid">
        {filteredProducts.length === 0 ? (
          <p className="empty-text">
            No footwear found
          </p>
        ) : (
          filteredProducts.map((product) => (
            <div key={product.id} className="product-card">

              {/* ❤️ WISHLIST */}
              <div
                className={`wishlist-icon ${
                  isWishlisted(product.id) ? "active" : ""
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
                <p className="rating">⭐ {product.rating}</p>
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
          ))
        )}
      </div>
    </div>
  );
}
