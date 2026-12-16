import { useLocation, useNavigate } from "react-router-dom";
import products from "../data/products";
import "../App.css";

export default function Search() {
  const navigate = useNavigate();
  const query = new URLSearchParams(useLocation().search)
    .get("q")
    ?.toLowerCase();

  const results = products.filter((product) =>
    product.name.toLowerCase().includes(query) ||
    product.category.toLowerCase().includes(query) ||
    product.type.toLowerCase().includes(query) ||
    product.tags.some(tag =>
      tag.toLowerCase().includes(query)
    )
  );

  return (
    <div className="page search-page">
      <h3>
        Search results for "<span>{query}</span>"
      </h3>

      {results.length === 0 ? (
        <p>No products found 😢</p>
      ) : (
        <div className="product-grid">
          {results.map(item => (
            <div
              key={item.id}
              className="product-card"
              onClick={() => navigate(`/product/${item.id}`)}
            >
              <img src={item.img} alt={item.name} />
              <h4>{item.name}</h4>

              <p className="price">
                <span className="strike">₹{item.mrp}</span>{" "}
                <strong>₹{item.price}</strong>
              </p>

              <p className="rating">⭐ {item.rating}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
