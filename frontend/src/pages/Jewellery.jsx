import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import jewelleryProducts from "../data/jewelleryProducts";
import "../App.css";

export default function Jewellery() {
  const navigate = useNavigate();

  const [wishlist, setWishlist] = useState([]);

  /* 🔍 SEARCH STATE */
  const [search, setSearch] = useState("");

  /* 🔍 FILTER PRODUCTS */
  const filteredProducts = jewelleryProducts.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  // ✅ LOAD WISHLIST
  useEffect(() => {
    const saved =
      JSON.parse(localStorage.getItem("wishlist")) || [];
    setWishlist(saved);
  }, []);

  // ❤️ TOGGLE WISHLIST
  const toggleWishlist = (product) => {
    let updatedWishlist;

    if (wishlist.find(p => p.id === product.id)) {
      updatedWishlist = wishlist.filter(
        p => p.id !== product.id
      );
    } else {
      updatedWishlist = [...wishlist, product];
    }

    setWishlist(updatedWishlist);
    localStorage.setItem(
      "wishlist",
      JSON.stringify(updatedWishlist)
    );
  };

  // 🛒 ADD TO CART
  const addToCart = (product) => {
    const cart =
      JSON.parse(localStorage.getItem("cart")) || [];
    const existing = cart.find(p => p.id === product.id);

    if (existing) existing.qty += 1;
    else cart.push({ ...product, qty: 1 });

    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to cart 🛒");
  };

  // ⚡ BUY NOW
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
        <h2>💍 Jewellery Store</h2>
        <p>Elegant & stylish jewellery for every occasion</p>
      </div>

      {/* 🔍 SEARCH BAR */}
      <div className="category-search">
        <input
          type="text"
          placeholder="Search jewellery..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* PRODUCTS GRID */}
      <div className="product-grid">
        {filteredProducts.length === 0 ? (
          <p className="empty-text">
            No jewellery found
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
