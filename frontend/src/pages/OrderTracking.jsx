import { useEffect, useState } from "react";
import "../App.css";

const steps = [
  "Order Placed",
  "Shipped",
  "Out for Delivery",
  "Delivered"
];

export default function OrderTracking() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setStep(prev => (prev < steps.length - 1 ? prev + 1 : prev));
    }, 2000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="page tracking-page">
      <h2>Track Your Order 🚚</h2>

      <div className="tracking-steps">
        {steps.map((s, i) => (
          <div
            key={i}
            className={`track-step ${i <= step ? "active" : ""}`}
          >
            {s}
          </div>
        ))}
      </div>
    </div>
  );
}
