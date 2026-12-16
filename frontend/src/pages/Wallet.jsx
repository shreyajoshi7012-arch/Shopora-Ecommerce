import { useEffect, useState } from "react";
import "../App.css";

export default function Wallet() {
  const [wallet, setWallet] = useState([]);

  useEffect(() => {
    const saved =
      JSON.parse(localStorage.getItem("walletVouchers")) || [];
    setWallet(saved);
  }, []);

  if (wallet.length === 0) {
    return (
      <div className="page">
        <h3>👛 My Wallet</h3>
        <p>No vouchers yet</p>
      </div>
    );
  }

  return (
    <div className="page wallet-page">
      <h2>👛 My Wallet</h2>

      {wallet.map((item) => (
        <div key={item.id} className="wallet-card">
          <h4>{item.label}</h4>
          <p>Value: ₹{item.value}</p>
          <p>Status: {item.status}</p>
          <p>Date: {item.date}</p>
        </div>
      ))}
    </div>
  );
}
