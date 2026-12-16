import { useEffect } from "react";
import "../App.css";

export default function SplashScreen({ onFinish }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 4200); // total animation time

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="splash-container">
      <div className="cart-box">
        🛒
        <div className="falling-letters">
          {"SHOPORA".split("").map((char, i) => (
            <span
              key={i}
              className="letter"
              style={{ animationDelay: `${i * 0.3}s` }}
            >
              {char}
            </span>
          ))}
        </div>

        <div className="falling-gift">🎁</div>
      </div>
    </div>
  );
}
