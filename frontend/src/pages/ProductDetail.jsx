import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";

/* 🔹 IMPORT ALL PRODUCT SOURCES */
import skincareProducts from "../data/products";
import jewelleryProducts from "../data/jewelleryProducts";
import footwearProducts from "../data/footwearProducts";
import electronicsProducts from "../data/electronicsProducts";
import toysProducts from "../data/toysProducts";
import makeupProducts from "../data/makeupProducts";
import bagsProducts from "../data/bagsProducts";
import fashionProducts from "../data/fashionProducts";

import "../App.css";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [selectedSize, setSelectedSize] = useState(null);
  const [showSizeChart, setShowSizeChart] = useState(false);

  /* ✅ MERGE ALL PRODUCTS */
  const ALL_PRODUCTS = [
    ...skincareProducts,
    ...jewelleryProducts,
    ...footwearProducts,
    ...electronicsProducts,
    ...toysProducts,
    ...makeupProducts,
    ...bagsProducts,
    ...fashionProducts
  ];

  const product = ALL_PRODUCTS.find(
    (p) => String(p.id) === String(id)
  );

  if (!product) {
    return (
      <div className="page">
        <h2>❌ Product not found</h2>
        <button onClick={() => navigate(-1)}>Go Back</button>
      </div>
    );
  }

  const isFashion = product.bodyTypes;
  const isFootwear = footwearProducts.some(p => p.id === product.id);

  /* 🛒 ADD TO CART */
  const addToCart = () => {
    if ((isFashion || isFootwear) && !selectedSize) {
      alert("Please select a size");
      return;
    }

    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push({ ...product, size: selectedSize, qty: 1 });
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to cart 🛒");
  };

  /* ⚡ BUY NOW */
  const buyNow = () => {
    if ((isFashion || isFootwear) && !selectedSize) {
      alert("Please select a size");
      return;
    }

    localStorage.setItem(
      "checkoutProduct",
      JSON.stringify({ ...product, size: selectedSize, qty: 1 })
    );
    navigate("/order-summary");
  };

  return (
    <div className="page product-detail-page">

      <img src={product.img} alt={product.name} className="product-full-img" />

      <h2>{product.name}</h2>

      <p className="price">
        <strong>₹{product.price}</strong>
      </p>

      {/* 👗 CLOTHES SIZE */}
      {isFashion && (
        <div className="size-section">
          <p className="size-title">Select Size</p>
          <div className="size-row">
            {["S", "M", "L", "XL"].map(size => (
              <button
                key={size}
                className={`size-btn ${selectedSize === size ? "active" : ""}`}
                onClick={() => setSelectedSize(size)}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 👟 FOOTWEAR SIZE */}
      {isFootwear && (
        <div className="size-section">
          <div className="size-header">
            <p className="size-title">Select Size (UK/India)</p>
            <span
              className="size-chart-link"
              onClick={() => setShowSizeChart(true)}
            >
              Size Chart 📏
            </span>
          </div>

          <div className="size-row">
            {[4, 5, 6, 7, 8].map(size => (
              <button
                key={size}
                className={`size-btn ${selectedSize === size ? "active" : ""}`}
                onClick={() => setSelectedSize(size)}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ACTIONS */}
      <div className="product-actions">
        <button className="add-cart-btn" onClick={addToCart}>
          Add to Cart
        </button>
        <button className="buy-btn" onClick={buyNow}>
          Buy Now
        </button>
      </div>

      {/* 📏 SIZE CHART MODAL */}
      {showSizeChart && (
        <div className="modal-overlay" onClick={() => setShowSizeChart(false)}>
          <div className="size-chart-modal" onClick={(e) => e.stopPropagation()}>
            <h3>Women’s Footwear Size Chart</h3>

            <table className="size-table">
              <thead>
                <tr>
                  <th>UK / India</th>
                  <th>US</th>
                  <th>EU</th>
                  <th>Foot Length (cm)</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>4</td><td>5</td><td>37</td><td>24.5</td></tr>
                <tr><td>5</td><td>6</td><td>38</td><td>25.2</td></tr>
                <tr><td>6</td><td>7</td><td>39</td><td>25.8</td></tr>
                <tr><td>7</td><td>8</td><td>40</td><td>26.5</td></tr>
                <tr><td>8</td><td>9</td><td>41</td><td>27.1</td></tr>
              </tbody>
            </table>

            <button
              className="close-btn"
              onClick={() => setShowSizeChart(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
