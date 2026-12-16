import { useState } from "react";
import "../App.css";

export default function Gift() {
  const TOTAL_VOUCHERS = 20;
  const MAX_BLAST = 2;

  const rewards = [
    { label: "₹10 Cashback 💰", value: 10 },
  { label: "₹20 Cashback 💸", value: 20 },
  { label: "Oops! Try Again 😅", value: 0 },
  { label: "₹100 Cashback 💳", value: 100 },
  { label: "Oops! Try Again 😅", value: 0 },
  { label: "Better Luck Next Time 🙂", value: 0 },
  { label: "₹1000 Cashback 💎", value: 1000 },
  { label: "1 Gold Coin 🪙", value: 150 },
  { label: "Oops! Try Again 😅", value: 0 },
  { label: "1 Silver Coin ⚪", value: 80 },
   { label: "Almost There 🤞", value: 0 },
  { label: "Free Shipping Coupon 🚚", value: 50 },
  { label: "10% OFF Coupon 🏷️", value: 100 },
  { label: "20% OFF Coupon 🔖", value: 200 },
  { label: "Better Luck Next Time 🙂", value: 0 },
  { label: "🎬2 Movie Tickets 🎟️🎟️", value: 500 },
  { label: "Hawaii Trip Tickets ✈️🌴", value: 10000 },
  { label: "Better Luck Next Time 🙂", value: 0 },
  { label: "10% OFF Coupon 🏷️", value: 100 },
   { label: "Almost There 🤞", value: 0 },
  { label: "Better Luck Next Time 🙂", value: 0 },
  { label: "Oops! Try Again 😅", value: 0 },
  { label: "₹1000 Cashback 💎", value: 1000 }

  ];

  const [blastedCount, setBlastedCount] = useState(0);
  const [vouchers, setVouchers] = useState(
    Array.from({ length: TOTAL_VOUCHERS }, () => ({
      blasted: false,
      reward: null
    }))
  );

  const blastVoucher = (index) => {
    if (blastedCount >= MAX_BLAST) return;
    if (vouchers[index].blasted) return;

    const randomReward =
      rewards[Math.floor(Math.random() * rewards.length)];

    const updated = [...vouchers];
    updated[index] = {
      blasted: true,
      reward: randomReward
    };

    setVouchers(updated);
    setBlastedCount(blastedCount + 1);

    // ✅ SAVE TO WALLET (IMPORTANT FIX)
    if (randomReward.value > 0) {
      const wallet =
        JSON.parse(localStorage.getItem("walletVouchers")) || [];

      wallet.push({
        id: Date.now(),
        label: randomReward.label,
        value: randomReward.value,
        date: new Date().toLocaleDateString(),
        status: "ACTIVE"
      });

      localStorage.setItem(
        "walletVouchers",
        JSON.stringify(wallet)
      );
    }
  };

  return (
    <div className="page gift-page">
      <h2>🎁 Blast & Win</h2>
      <p>Pick any 2 vouchers & try your luck</p>

      <div className="voucher-grid">
        {vouchers.map((v, i) => (
          <div
            key={i}
            className={`voucher-card ${
              v.blasted ? "blasted" : ""
            } ${blastedCount >= MAX_BLAST ? "disabled" : ""}`}
            onClick={() => blastVoucher(i)}
          >
            {!v.blasted ? (
              <span className="hidden-text">🎁 Tap to Blast</span>
            ) : (
              <span className="reward-text">
                {v.reward.label}
              </span>
            )}
          </div>
        ))}
      </div>

      {blastedCount >= MAX_BLAST && (
        <p className="limit-text">
          🔒 You have used your 2 chances
        </p>
      )}
    </div>
  );
}
