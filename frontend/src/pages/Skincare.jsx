import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

/* 🔹 SKINCARE IMAGES */
// TONERS
import beplainToner from "../assets/skincare/beplain_balancing toner.jpeg";
import foreverToner from "../assets/skincare/FOREVER_balancing toner.jpeg";

// SUNSCREENS
import banjaraSunscreen from "../assets/skincare/Banjara's_broad spectrum sunscreen.jpeg";
import bhuSunscreen from "../assets/skincare/Bhu_broad spectrum sunscreen.jpeg";
import laRocheSun from "../assets/skincare/LARoche-Posay_sunscreen.jpeg";
import laShield from "../assets/skincare/LA-Shield_mineral sunscreen.jpeg";
import lotusSpf from "../assets/skincare/LOTUS_spf sunscreen.jpeg";
import nutrinormSpf from "../assets/skincare/NUTRINORM_spf sunscreen.jpeg";
import uvDoux from "../assets/skincare/UVDoux_mineral sunscreen.jpeg";
import viccSun from "../assets/skincare/VICC_sunscreen.jpeg";

// CLEANSERS
import ceraveSA from "../assets/skincare/CeraVe_salicylic-acid-cleanser.jpeg";
import ceraveGel from "../assets/skincare/CeraVe-gelBase_cleanser.jpeg";
import cleanClear from "../assets/skincare/CleanClear_fragrance free cleanser.jpeg";
import cosrxSA from "../assets/skincare/COSRX_salicylic-acid-cleanser.jpeg";
import dhcCleanser from "../assets/skincare/DHC_mild foaming cleanser.jpeg";
import drSheths from "../assets/skincare/Dr.Sheth's_gentle cleanser.jpeg";
import garnierGel from "../assets/skincare/Garnier-gelBase_cleanser.jpeg";
import laRocheCleanser from "../assets/skincare/LA ROCHE-POSAY_gentle cleanser.jpeg";
import simpleCleanser from "../assets/skincare/Simple-creamCleanser.jpeg";
import bodyShopCleanser from "../assets/skincare/TheBodyShop-creamCleanser.jpeg";
import vanauraCleanser from "../assets/skincare/vanaura_mild foaming cleanser.jpeg";
import vanicreamCleanser from "../assets/skincare/VANICREAM_fragrance free cleanser.jpeg";

// MOISTURIZERS
import dermacoMoist from "../assets/skincare/dermaco-oilFree_moisturizer.jpeg";
import mamaearthMoist from "../assets/skincare/mamaearth-oilFree-moisturizer.jpeg";
import mildByNature from "../assets/skincare/mildbynature_hydrating_moisturizer.jpeg";
import klairsMoist from "../assets/skincare/Klair's_soothing moisturizer.jpeg";
import neutridermMoist from "../assets/skincare/Neutriderm-hydrating_moisturizer.jpeg";
import niveaMoist from "../assets/skincare/NIVEA_lightweight moisturizer.jpeg";
import pilgrimTeaTree from "../assets/skincare/PILGRIM_tea tree moisturizer.jpeg";
import sephoraMoist from "../assets/skincare/SEPHORA_soothing moisturizer.jpeg";
import simpleMoist from "../assets/skincare/Simple_lightweight moisturizer.jpeg";
import teaTreeMoist from "../assets/skincare/teatree-tea tree moisturizer.jpeg";

// SERUMS
import dermatouchVC from "../assets/skincare/DERMATOUCH_vitamin c serum.jpeg";
import minimalistVC from "../assets/skincare/Minimalist_vitamin c serum.jpeg";
import foxtaleHA from "../assets/skincare/Foxtale_HyaluronicSerum.jpeg";
import pondsSerum from "../assets/skincare/POND'S_HyaluronicSerum.jpeg";

// MASKS / GELS
import dotKeyMask from "../assets/skincare/Dot&Key-clayMask.jpeg";
import pondsMask from "../assets/skincare/Pond's-clayMask.jpeg";
import muradSpot from "../assets/skincare/Murad_spot treatment gel.jpeg";
import consciousChemist from "../assets/skincare/ConsciousChemist_spot treatment gel.jpeg";
import nathabitAloe from "../assets/skincare/nathabit_aloe vera gel.jpeg";
import rivonaAloe from "../assets/skincare/RIVONA_aloe vera gel.jpeg";

// NIGHT CREAMS
import lotusNight from "../assets/skincare/LOTUS_nourishing-night-cream.jpeg";
import bodyShopNight from "../assets/skincare/TheBodyShop_nourishing-night-cream.jpeg";

export default function Skincare() {
  const navigate = useNavigate();

  const [selectedSkin, setSelectedSkin] = useState("all");
  const [wishlistUpdate, setWishlistUpdate] = useState(false);

  const wishlist =
    JSON.parse(localStorage.getItem("wishlist")) || [];

  /* ================= WISHLIST TOGGLE ================= */
  const toggleWishlist = (product) => {
    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    const exists = wishlist.find(item => item.id === product.id);

    if (exists) {
      wishlist = wishlist.filter(item => item.id !== product.id);
    } else {
      wishlist.push(product);
    }

    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    setWishlistUpdate(!wishlistUpdate); // force re-render
  };

  /* ================= SKIN TYPES ================= */
  const skinTypes = [
    { key: "all", name: "All", icon: "✨" },
    { key: "oily", name: "Oily", icon: "🌵" },
    { key: "dry", name: "Dry", icon: "🔥" },
    { key: "acne", name: "Acne", icon: "⚖️" },
    { key: "combination", name: "Combination", icon: "🌿" },
    { key: "normal", name: "Normal", icon: "🌸" },
    { key: "sensitive", name: "Sensitive", icon: "💧" }
  ];

  /* ================= PRODUCTS ================= */
  const products = [
   
  // 🔹 TONERS
  {
    id: 1,
    name: "Beplain Balancing Toner",
    price: "₹699",
    rating: "4.6 ⭐",
    img: beplainToner,
    details: "Helps balance skin oil and maintain hydration.",
    skinTypes: ["oily", "combination"]
  },
  {
    id: 2,
    name: "Forever Balancing Toner",
    price: "₹599",
    rating: "4.4 ⭐",
    img: foreverToner,
    details: "Soothing toner for daily skin balance.",
    skinTypes: ["normal", "combination"]
  },

  // 🔹 SUNSCREENS
  {
    id: 3,
    name: "Banjara’s Broad Spectrum Sunscreen",
    price: "₹399",
    rating: "4.3 ⭐",
    img: banjaraSunscreen,
    details: "Protects skin from UVA & UVB rays.",
    skinTypes: ["all"]
  },
  {
    id: 4,
    name: "Bhu Broad Spectrum Sunscreen",
    price: "₹429",
    rating: "4.4 ⭐",
    img: bhuSunscreen,
    details: "Lightweight sunscreen suitable for sensitive skin.",
    skinTypes: ["all", "sensitive"]
  },
  {
    id: 5,
    name: "La Roche-Posay Sunscreen",
    price: "₹1,499",
    rating: "4.7 ⭐",
    img: laRocheSun,
    details: "Dermatologist-recommended sun protection.",
    skinTypes: ["sensitive", "dry"]
  },
  {
    id: 6,
    name: "LA Shield Mineral Sunscreen",
    price: "₹699",
    rating: "4.6 ⭐",
    img: laShield,
    details: "Mineral-based sunscreen for sensitive skin.",
    skinTypes: ["sensitive", "all"]
  },
  {
    id: 7,
    name: "Lotus SPF Sunscreen",
    price: "₹475",
    rating: "4.3 ⭐",
    img: lotusSpf,
    details: "Daily sun protection with natural extracts.",
    skinTypes: ["normal", "oily"]
  },
  {
    id: 8,
    name: "Nutrinorm SPF Sunscreen",
    price: "₹599",
    rating: "4.4 ⭐",
    img: nutrinormSpf,
    details: "Non-greasy sunscreen with SPF protection.",
    skinTypes: ["oily", "combination"]
  },
  {
    id: 9,
    name: "UV Doux Mineral Sunscreen",
    price: "₹799",
    rating: "4.6 ⭐",
    img: uvDoux,
    details: "Ultra-light mineral sunscreen.",
    skinTypes: ["sensitive", "all"]
  },
  {
    id: 10,
    name: "VICC Sunscreen",
    price: "₹349",
    rating: "4.2 ⭐",
    img: viccSun,
    details: "Affordable everyday sunscreen.",
    skinTypes: ["all"]
  },

  // 🔹 CLEANSERS
  {
    id: 11,
    name: "CeraVe Salicylic Acid Cleanser",
    price: "₹899",
    rating: "4.7 ⭐",
    img: ceraveSA,
    details: "Gently exfoliates and cleans pores.",
    skinTypes: ["acne", "oily"]
  },
  {
    id: 12,
    name: "CeraVe Gel Cleanser",
    price: "₹849",
    rating: "4.6 ⭐",
    img: ceraveGel,
    details: "Foaming gel cleanser for daily use.",
    skinTypes: ["normal", "combination"]
  },
  {
    id: 13,
    name: "Clean & Clear Cleanser",
    price: "₹299",
    rating: "4.2 ⭐",
    img: cleanClear,
    details: "Oil-free cleanser for acne-prone skin.",
    skinTypes: ["oily", "acne"]
  },
  {
    id: 14,
    name: "COSRX Salicylic Acid Cleanser",
    price: "₹950",
    rating: "4.6 ⭐",
    img: cosrxSA,
    details: "Deep pore cleansing with salicylic acid.",
    skinTypes: ["oily", "acne"]
  },
  {
    id: 15,
    name: "DHC Mild Foaming Cleanser",
    price: "₹799",
    rating: "4.6 ⭐",
    img: dhcCleanser,
    details: "Gentle Japanese foaming cleanser.",
    skinTypes: ["dry", "sensitive"]
  },
  {
    id: 16,
    name: "Dr Sheth’s Gentle Cleanser",
    price: "₹649",
    rating: "4.6 ⭐",
    img: drSheths,
    details: "Soap-free cleanser for sensitive skin.",
    skinTypes: ["sensitive"]
  },
  {
    id: 17,
    name: "Garnier Gel Cleanser",
    price: "₹349",
    rating: "4.3 ⭐",
    img: garnierGel,
    details: "Refreshing gel cleanser.",
    skinTypes: ["oily"]
  },
  {
    id: 18,
    name: "La Roche-Posay Gentle Cleanser",
    price: "₹1,299",
    rating: "4.7 ⭐",
    img: laRocheCleanser,
    details: "Ultra-gentle cleanser for sensitive skin.",
    skinTypes: ["sensitive", "dry"]
  },
  {
    id: 19,
    name: "Simple Cream Cleanser",
    price: "₹399",
    rating: "4.5 ⭐",
    img: simpleCleanser,
    details: "No-harsh-chemicals cream cleanser.",
    skinTypes: ["dry", "sensitive"]
  },
  {
    id: 20,
    name: "The Body Shop Cream Cleanser",
    price: "₹695",
    rating: "4.5 ⭐",
    img: bodyShopCleanser,
    details: "Nourishing cream-based cleanser.",
    skinTypes: ["dry"]
  },
  {
    id: 21,
    name: "Vanaura Mild Foaming Cleanser",
    price: "₹499",
    rating: "4.4 ⭐",
    img: vanauraCleanser,
    details: "Mild foam for daily cleansing.",
    skinTypes: ["all"]
  },
  {
    id: 22,
    name: "Vanicream Fragrance-Free Cleanser",
    price: "₹899",
    rating: "4.7 ⭐",
    img: vanicreamCleanser,
    details: "Dermatologist-tested gentle cleanser.",
    skinTypes: ["sensitive", "all"]
  },

  // 🔹 MOISTURIZERS
  {
    id: 23,
    name: "Derma Co Oil-Free Moisturizer",
    price: "₹499",
    rating: "4.5 ⭐",
    img: dermacoMoist,
    details: "Lightweight oil-free hydration.",
    skinTypes: ["oily", "combination"]
  },
  {
    id: 24,
    name: "Mamaearth Oil-Free Moisturizer",
    price: "₹399",
    rating: "4.3 ⭐",
    img: mamaearthMoist,
    details: "Hydration without greasiness.",
    skinTypes: ["oily"]
  },
  {
    id: 25,
    name: "Mild By Nature Hydrating Moisturizer",
    price: "₹699",
    rating: "4.6 ⭐",
    img: mildByNature,
    details: "Deep hydration for dry skin.",
    skinTypes: ["dry"]
  },
  {
    id: 26,
    name: "Klairs Soothing Moisturizer",
    price: "₹1,299",
    rating: "4.7 ⭐",
    img: klairsMoist,
    details: "Calms irritated skin.",
    skinTypes: ["sensitive"]
  },
  {
    id: 27,
    name: "Neutriderm Hydrating Moisturizer",
    price: "₹799",
    rating: "4.5 ⭐",
    img: neutridermMoist,
    details: "Dermatological hydration care.",
    skinTypes: ["dry", "normal"]
  },
  {
    id: 28,
    name: "Nivea Lightweight Moisturizer",
    price: "₹249",
    rating: "4.4 ⭐",
    img: niveaMoist,
    details: "Light daily moisturizing cream.",
    skinTypes: ["normal"]
  },
  {
    id: 29,
    name: "Pilgrim Tea Tree Moisturizer",
    price: "₹550",
    rating: "4.3 ⭐",
    img: pilgrimTeaTree,
    details: "Controls oil and acne.",
    skinTypes: ["oily", "acne"]
  },
  {
    id: 30,
    name: "Sephora Soothing Moisturizer",
    price: "₹1,099",
    rating: "4.6 ⭐",
    img: sephoraMoist,
    details: "Premium soothing hydration.",
    skinTypes: ["dry", "sensitive"]
  },
  {
    id: 31,
    name: "Simple Lightweight Moisturizer",
    price: "₹425",
    rating: "4.5 ⭐",
    img: simpleMoist,
    details: "Gentle moisturizer for sensitive skin.",
    skinTypes: ["sensitive"]
  },
  {
    id: 32,
    name: "Tea Tree Moisturizer",
    price: "₹499",
    rating: "4.3 ⭐",
    img: teaTreeMoist,
    details: "Helps fight acne and oil.",
    skinTypes: ["acne", "oily"]
  },

  // 🔹 SERUMS
  {
    id: 33,
    name: "Dermatouch Vitamin C Serum",
    price: "₹699",
    rating: "4.6 ⭐",
    img: dermatouchVC,
    details: "Brightens skin and reduces dullness.",
    skinTypes: ["normal", "dry"]
  },
  {
    id: 34,
    name: "Minimalist Vitamin C Serum",
    price: "₹699",
    rating: "4.7 ⭐",
    img: minimalistVC,
    details: "Clinically formulated vitamin C.",
    skinTypes: ["all"]
  },
  {
    id: 35,
    name: "Foxtale Hyaluronic Acid Serum",
    price: "₹599",
    rating: "4.5 ⭐",
    img: foxtaleHA,
    details: "Deep hydration booster.",
    skinTypes: ["dry", "all"]
  },
  {
    id: 36,
    name: "Pond’s Hyaluronic Serum",
    price: "₹499",
    rating: "4.4 ⭐",
    img: pondsSerum,
    details: "Locks moisture and plumps skin.",
    skinTypes: ["normal", "dry"]
  },

  // 🔹 MASKS / GELS
  {
    id: 37,
    name: "Dot & Key Clay Mask",
    price: "₹549",
    rating: "4.4 ⭐",
    img: dotKeyMask,
    details: "Removes excess oil and impurities.",
    skinTypes: ["oily"]
  },
  {
    id: 38,
    name: "Pond’s Clay Mask",
    price: "₹399",
    rating: "4.3 ⭐",
    img: pondsMask,
    details: "Deep cleansing clay formula.",
    skinTypes: ["oily"]
  },
  {
    id: 39,
    name: "Murad Spot Treatment Gel",
    price: "₹1,599",
    rating: "4.7 ⭐",
    img: muradSpot,
    details: "Fast-acting acne spot treatment.",
    skinTypes: ["acne"]
  },
  {
    id: 40,
    name: "Conscious Chemist Spot Gel",
    price: "₹499",
    rating: "4.5 ⭐",
    img: consciousChemist,
    details: "Targets acne and blemishes.",
    skinTypes: ["acne"]
  },
  {
    id: 41,
    name: "Nathabit Aloe Vera Gel",
    price: "₹349",
    rating: "4.4 ⭐",
    img: nathabitAloe,
    details: "Pure aloe gel for soothing skin.",
    skinTypes: ["all"]
  },
  {
    id: 42,
    name: "Rivona Aloe Vera Gel",
    price: "₹299",
    rating: "4.3 ⭐",
    img: rivonaAloe,
    details: "Hydrating aloe gel for daily use.",
    skinTypes: ["all"]
  },

  // 🔹 NIGHT CREAMS
  {
    id: 43,
    name: "Lotus Nourishing Night Cream",
    price: "₹575",
    rating: "4.4 ⭐",
    img: lotusNight,
    details: "Repairs skin overnight.",
    skinTypes: ["dry", "normal"]
  },
  {
    id: 44,
    name: "The Body Shop Night Cream",
    price: "₹1,095",
    rating: "4.6 ⭐",
    img: bodyShopNight,
    details: "Deep nourishment while you sleep.",
    skinTypes: ["dry"]
  }


  ];

  /* ================= FILTER ================= */
  const filteredProducts =
    selectedSkin === "all"
      ? products
      : products.filter(p => p.skinTypes.includes(selectedSkin));

  return (
    <div className="page skincare-page">

      {/* HEADER */}
      <div className="fashion-banner">
        <h2>Skincare Store</h2>
        <p>Choose products perfect for your skin ✨</p>
      </div>

      {/* SKIN TYPE SELECTOR */}
      <h3 className="section-title">Choose Your Skin Type</h3>

      <div className="bodytype-row">
        {skinTypes.map(type => (
          <button
            key={type.key}
            className={`bodytype-btn ${selectedSkin === type.key ? "active" : ""}`}
            onClick={() => setSelectedSkin(type.key)}
          >
            <span className="bodytype-icon">{type.icon}</span>
            <span>{type.name}</span>
          </button>
        ))}
      </div>

      {/* PRODUCT GRID */}
      <div className="product-grid">
        {filteredProducts.map(item => (
          <div key={item.id} className="product-card">

            {/* ❤️ WISHLIST ICON */}
            <span
              className="wishlist-heart"
              onClick={(e) => {
                e.stopPropagation();
                toggleWishlist(item);
              }}
            >
              {wishlist.some(w => w.id === item.id) ? "❤️" : "🤍"}
            </span>

            <img
              src={item.img}
              alt={item.name}
              onClick={() => navigate(`/product/${item.id}`)}
            />

            <h4>{item.name}</h4>
            <p className="price">{item.price}</p>
            <p className="rating">{item.rating}</p>
          </div>
        ))}
      </div>

    </div>
  );
}
