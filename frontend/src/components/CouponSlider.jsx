import { useEffect, useRef } from "react";
import "../App.css";

export default function CouponSlider() {
  const sliderRef = useRef(null);

  useEffect(() => {
    const slider = sliderRef.current;
    let scrollAmount = 0;

    const slide = setInterval(() => {
      if (!slider) return;

      scrollAmount += slider.offsetWidth;

      if (scrollAmount >= slider.scrollWidth - slider.offsetWidth) {
        scrollAmount = 0;
      }

      slider.scrollTo({
        left: scrollAmount,
        behavior: "smooth",
      });
    }, 3000); // 3 seconds

    return () => clearInterval(slide);
  }, []);

  const coupons = [
    "🔥 Deals from ₹9",
    "💄 Beauty Sale – 50% OFF",
    "👗 Fashion Bonanza",
    "🧴 Skincare Essentials",
    "💍 Jewellery Offers",
    "👜 Bags Under ₹499",
    "🧸 Toys Discount",
  ];

  return (
    <div className="auto-slider" ref={sliderRef}>
      {coupons.map((item, index) => (
        <div className="auto-slide" key={index}>
          {item}
        </div>
      ))}
    </div>
  );
}
