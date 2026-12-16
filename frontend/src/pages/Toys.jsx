import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

/* 🧸 TOY IMAGES */
import berryBunny from "../assets/toys/BerryBunny.jpeg";
import blueTeddy from "../assets/toys/BlueTeddy.jpeg";
import brownGiantTeddy from "../assets/toys/BrowGiantTeddyBear.jpeg";
import brownBunny from "../assets/toys/brownBunny.jpeg";
import doremon from "../assets/toys/Doremon.jpeg";
import panda from "../assets/toys/Panda.jpeg";
import panda2 from "../assets/toys/Panda2.jpeg";
import peachKitty from "../assets/toys/PeachKitty.jpeg";
import pinkKitty from "../assets/toys/PinkKitty.jpeg";
import shinchan from "../assets/toys/Shinchan.jpeg";
import shinchan2 from "../assets/toys/Shinchan2.jpeg";
import shinchanSquad from "../assets/toys/ShinchanSquad.jpeg";
import whiteBunnys from "../assets/toys/WhiteBunnys.jpeg";
import whiteGiantTeddy from "../assets/toys/WhiteGiantTeddyBear.jpeg";

export default function Toys() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [wishlistUpdate, setWishlistUpdate] = useState(false);

  const wishlist =
    JSON.parse(localStorage.getItem("wishlist")) || [];

  /* 🔔 NOTIFY ME */
  const notifyMe = (productName) => {
    alert(
      `🔔 Notification Enabled!\n\nWe’ll notify you when "${productName}" is back in stock.`
    );
  };

  /* ❤️ TOGGLE WISHLIST */
  const toggleWishlist = (product) => {
    let list =
      JSON.parse(localStorage.getItem("wishlist")) || [];

    const exists = list.find(item => item.id === product.id);

    if (exists) {
      list = list.filter(item => item.id !== product.id);
    } else {
      list.push(product);
    }

    localStorage.setItem("wishlist", JSON.stringify(list));
    setWishlistUpdate(!wishlistUpdate);
  };

  /* 🛒 ADD TO CART */
  const addToCart = (product) => {
    const cart =
      JSON.parse(localStorage.getItem("cart")) || [];

    const exists = cart.find(item => item.id === product.id);

    if (exists) exists.qty += 1;
    else cart.push({ ...product, qty: 1 });

    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to cart 🛒");
  };

  /* 🧸 TOYS DATA */
  const toys = [
    { id: 101, name: "Berry Bunny", price: 499, img: berryBunny },
    {
      id: 102,
      name: "Blue Teddy",
      price: 699,
      img: blueTeddy,
      outOfStock: true // ❌ OUT OF STOCK
    },
    { id: 103, name: "Brown Giant Teddy", price: 1299, img: brownGiantTeddy },
    { id: 104, name: "Brown Bunny", price: 549, img: brownBunny },
    { id: 105, name: "Doremon Soft Toy", price: 799, img: doremon },
    { id: 106, name: "Panda Toy", price: 599, img: panda },
    { id: 107, name: "Cute Panda", price: 649, img: panda2 },
    { id: 108, name: "Peach Kitty", price: 699, img: peachKitty },
    { id: 109, name: "Pink Kitty", price: 699, img: pinkKitty },
    { id: 110, name: "Shinchan", price: 799, img: shinchan },
    { id: 111, name: "Shinchan Fun Toy", price: 849, img: shinchan2 },
    { id: 112, name: "Shinchan Squad", price: 1299, img: shinchanSquad },
    { id: 113, name: "White Bunnies Set", price: 999, img: whiteBunnys },
    { id: 114, name: "White Giant Teddy", price: 1499, img: whiteGiantTeddy }
  ];

  /* 🔍 SEARCH FILTER */
  const filteredToys = toys.filter(t =>
    t.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page toys-page">

      {/* HEADER */}
      <div className="fashion-banner">
        <h2>Toys Store 🧸</h2>
        <p>Fun & cute toys for everyone</p>
      </div>

      {/* SEARCH */}
      <div className="category-search">
        <input
          type="text"
          placeholder="Search toys..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* PRODUCT GRID */}
      <div className="product-grid">
        {filteredToys.map(item => (
          <div key={item.id} className="product-card">

            {/* ❤️ WISHLIST */}
            <span
              className="wishlist-heart"
              onClick={(e) => {
                e.stopPropagation();
                toggleWishlist(item);
              }}
            >
              {wishlist.some(w => w.id === item.id)
                ? "❤️"
                : "🤍"}
            </span>

            <img
              src={item.img}
              alt={item.name}
              onClick={() =>
                navigate(`/product/${item.id}`)
              }
            />

            <h4>{item.name}</h4>
            <p className="price">₹{item.price}</p>

            {/* ✅ ACTIONS WITH OUT OF STOCK */}
            <div className="product-actions">
              {item.outOfStock ? (
                <>
                  <span className="out-badge">Out of Stock</span>
                  <button
                    className="notify-btn"
                    onClick={() => notifyMe(item.name)}
                  >
                    🔔 Notify Me
                  </button>
                </>
              ) : (
                <>
                  <button
                    className="add-cart-btn"
                    onClick={() => addToCart(item)}
                  >
                    Add to Cart
                  </button>

                  <button
                    className="buy-btn"
                    onClick={() => {
                      localStorage.setItem(
                        "checkoutProduct",
                        JSON.stringify({ ...item, qty: 1 })
                      );
                      navigate("/order-summary");
                    }}
                  >
                    Buy Now
                  </button>
                </>
              )}
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}
