import { useNavigate } from "react-router-dom";
import "../App.css";

export default function Categories() {
  const navigate = useNavigate();

  const categories = [
    { name: "Fashion", icon: "👗", path: "/fashion" },
    { name: "Makeup", icon: "💄", path: "/makeup" },
    { name: "Skincare", icon: "🧴", path: "/skincare" },
    { name: "Jewellery", icon: "💍", path: "/jewellery" },
    { name: "Electronics", icon: "📱", path: "/electronics" },
    { name: "Gifts", icon: "🎁", path: "/gift" },
    { name: "Footwear", icon: "👟", path: "/footwear" },
    { name: "Bags", icon: "👜", path: "/bags" },
    { name: "Toys", icon: "🧸", path: "/toys" }
  ];

  return (
    <div className="page categories-page">
      <h2 className="page-title">All Categories</h2>

      <div className="category-button-grid">
        {categories.map((cat, index) => (
          <button
            key={index}
            className="category-btn"
            onClick={() => navigate(cat.path)}
          >
            <span className="cat-icon">{cat.icon}</span>
            <span className="cat-name">{cat.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
