import { useNavigate } from "react-router-dom";
import "../App.css";

export default function Coupons() {
  const navigate = useNavigate();

  /* ✅ COUPONS WITH DISCOUNT VALUE */
  const coupons = [
    { code: "SAVE50", value: 50, desc: "Flat ₹50 OFF" },
    { code: "SAVE100", value: 100, desc: "Flat ₹100 OFF" },
    { code: "SAVE200", value: 200, desc: "Flat ₹200 OFF" },

    { code: "FASHION50", value: 150, desc: "Up to 50% off on Fashion" },
    { code: "MAKEUP40", value: 120, desc: "40% off on Makeup products" },
    { code: "SKINCARE30", value: 90, desc: "30% off on Skincare range" },
    { code: "JEWEL20", value: 80, desc: "20% off on Jewellery" },
    { code: "BAGS15", value: 60, desc: "15% off on Bags" },
    { code: "FOOTWEAR25", value: 100, desc: "25% off on Footwear" },
    { code: "FIRSTBUY10", value: 50, desc: "10% off on first purchase" },
    { code: "GIFT50", value: 50, desc: "₹50 off on Gift items" },
    { code: "SPECIAL15", value: 75, desc: "Extra 15% off today" },
    { code: "SHOPORA5", value: 40, desc: "5% cashback on all orders" }
  ];

  /* ✅ APPLY COUPON */
  const applyCoupon = (coupon) => {
    localStorage.setItem(
      "appliedCoupon",
      JSON.stringify(coupon)
    );

    alert(`✅ Coupon ${coupon.code} applied`);
    navigate("/order-summary");
  };

  return (
    <div className="page coupons-page">
      <h2 className="coupons-title">🎟️ Available Coupons</h2>

      <div className="coupon-list">
        {coupons.map((c) => (
          <div key={c.code} className="coupon-card">
            <div className="coupon-left">
              <h4 className="coupon-code">{c.code}</h4>
              <p className="coupon-desc">{c.desc}</p>
            </div>

            <button
              className="apply-btn"
              onClick={() => applyCoupon(c)}
            >
              Apply
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
