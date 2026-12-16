import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import AIChatbot from "../components/AIChatbot";
import HomeHeroAnimation from "../components/HomeHeroAnimation"; // ✅ ADDED
import "../App.css";

export default function Home() {
  const [index, setIndex] = useState(0);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  // ✅ DELIVERY ADDRESS STATE
  const [deliveryAddress, setDeliveryAddress] = useState(null);

  // ✅ LOAD ADDRESS FROM LOCALSTORAGE
  useEffect(() => {
    const savedAddress = JSON.parse(
      localStorage.getItem("deliveryAddress")
    );
    setDeliveryAddress(savedAddress);
  }, []);

  // ✅ CATEGORIES
  const categories = [
    { name: "Fashion", icon: "👗", path: "/fashion" },
    { name: "Makeup", icon: "💄", path: "/makeup" },
    { name: "Skincare", icon: "🧴", path: "/skincare" },
    { name: "Jewellery", icon: "💍", path: "/jewellery" },
    { name: "Toys", icon: "🧸", path: "/toys" },
    { name: "Electronics", icon: "📱", path: "/electronics" },
    { name: "Gifts", icon: "🎁", path: "/gift" },
    { name: "Footwear", icon: "👟", path: "/footwear" },
    { name: "Bags", icon: "👜", path: "/bags" }
  ];

  const coupons = [
    "FASHION50 👗 Flat 50% off on Fashion",
    "MAKEUP40 💄 40% off on Makeup products",
    "SKINCARE30 🧴 30% off on Skincare range",
    "JEWEL20 💍 20% off on Jewellery",
    "BAGS15 👜 15% off on Bags",
    "FOOTWEAR25 👟 25% off on Footwear",
    "FIRSTBUY10 🎉 10% off on first purchase",
    "BEAUTY60 💅 Up to 60% off on Beauty",
    "STYLE70 🔥 Flat 70% off on Selected Styles",
    "WINTER40 🧥 40% off on Winter Wear",
    "SUMMER30 🌞 30% off Summer Collection",
    "NEWUSER20 🆕 20% off for New Users",
    "GIFT50 🎁 ₹50 off on Gift items",
    "SPECIAL15 ⚡ Extra 15% off today",
    "SHOPORA5 💰 5% cashback on all orders"
  ];

  // ✅ AUTO SLIDER
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % coupons.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [coupons.length]);

  // ✅ SEARCH HANDLER
  const handleSearch = () => {
    if (!query.trim()) return;
    navigate(`/search?q=${query}`);
  };

  return (
    <>
      <div className="home">

        {/* TOP BRAND BAR */}
        <div className="brand-bar">
          <div className="brand-left">
            <div className="brand-logo">🛍️</div>
            <span className="brand-name">Shopora</span>
          </div>
        </div>

        {/* LOCATION BAR */}
        <div className="location-bar">
          🏠 Deliver to{" "}
          {deliveryAddress ? (
            <strong>
              {deliveryAddress.name}, {deliveryAddress.address}
            </strong>
          ) : (
            "Home"
          )}
        </div>

        {/* SEARCH BAR */}
        <div className="search-box">
          <input
            type="text"
            placeholder="Search for products, brands & more"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          />
          <span className="camera" onClick={handleSearch}>
            🔍
          </span>
        </div>

        {/* CATEGORIES */}
        <div className="category-row">
          {categories.map((cat) => (
            <Link
              to={cat.path}
              key={cat.name}
              className="category-icon"
            >
              <div className="icon-circle">{cat.icon}</div>
              <span>{cat.name}</span>
            </Link>
          ))}
        </div>

        {/* SLIDER */}
        <div className="slider-wrapper">
          <div
            className="slider-track"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {coupons.map((item, i) => (
              <div className="slider-slide" key={i}>
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* 🌸 HERO ANIMATION (NEW) */}
        <HomeHeroAnimation />

      </div>

      {/* AI CHATBOT */}
      <AIChatbot />
    </>
  );
}
