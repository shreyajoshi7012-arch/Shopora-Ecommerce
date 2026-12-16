import { useState } from "react";
import "../App.css";

export default function AIChatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      from: "bot",
      text: "Hi 👋 I’m GlowBee 🤖✨ Your shopping & beauty assistant. How can I help you today?"
    }
  ]);
  const [input, setInput] = useState("");

  const botReply = (userMsg) => {
    const msg = userMsg.toLowerCase();

    /* ================= ORDERS ================= */
    if (msg.includes("order") || msg.includes("track"))
      return "📦 You can track your orders from Account → Orders. Delivery usually takes 3–5 days.";

    if (msg.includes("cancel"))
      return "❌ You can cancel an order before it is shipped from Account → Orders.";

    /* ================= RETURNS & REFUNDS ================= */
    if (msg.includes("return") || msg.includes("refund"))
      return "🔄 Returns & refunds are available within 7 days of delivery. Refunds are processed within 5–7 working days.";

    /* ================= COUPONS ================= */
    if (msg.includes("coupon") || msg.includes("offer") || msg.includes("discount"))
      return "🏷️ You can find all active coupons in Account → Coupons. New offers arrive daily!";

    /* ================= CART & PAYMENT ================= */
    if (msg.includes("cart"))
      return "🛒 Items added to cart are saved automatically. Go to Cart to review or checkout.";

    if (msg.includes("payment") || msg.includes("pay"))
      return "💳 We support UPI, Debit/Credit Cards & Cash on Delivery.";

    /* ================= ACCOUNT ================= */
    if (msg.includes("login") || msg.includes("account"))
      return "👤 Try logging out and logging in again. You can also update details from Account → Edit Profile.";

    if (msg.includes("delete account"))
      return "⚠️ You can delete your account from Account → Security → Delete Account.";

    /* ================= SKINCARE ================= */
    if (msg.includes("oily skin"))
      return "🌵 Oily Skin Tip: Use gel-based cleanser, oil-free moisturizer & sunscreen daily.";

    if (msg.includes("dry skin"))
      return "🔥 Dry Skin Tip: Use cream cleanser, hydrating serum & thick moisturizer.";

    if (msg.includes("acne"))
      return "⚖️ Acne Tip: Salicylic acid cleanser + spot treatment works best. Avoid touching pimples.";

    if (msg.includes("sensitive skin"))
      return "💧 Sensitive Skin Tip: Use fragrance-free products and mineral sunscreen.";

    if (msg.includes("skin"))
      return "🧴 Basic Skincare: Cleanse → Treat → Moisturize → Sunscreen (AM).";

    /* ================= MAKEUP ================= */
    if (msg.includes("makeup"))
      return "💄 Makeup Tip: Always prep skin with moisturizer & primer for long-lasting makeup.";

    if (msg.includes("foundation"))
      return "🎨 Choose foundation based on your skin tone & undertone for natural finish.";

    if (msg.includes("party"))
      return "✨ Party Makeup Tip: Bold lips + subtle eyes always look elegant!";

    /* ================= FASHION ================= */
    if (msg.includes("size"))
      return "📏 Check size chart before ordering. If unsure, choose one size up.";

    if (msg.includes("fashion") || msg.includes("dress"))
      return "👗 Fashion Tip: Choose outfits according to your body type for best fit.";

    /* ================= GIFTS & ELECTRONICS ================= */
    if (msg.includes("gift"))
      return "🎁 Gifts section has perfumes, skincare kits & accessories perfect for all occasions.";

    if (msg.includes("electronic"))
      return "🔌 Electronics include skincare devices & personal care tools.";

    /* ================= GREETINGS ================= */
    if (msg.includes("hi") || msg.includes("hello"))
      return "Hello 😊 How can I assist you today?";

    if (msg.includes("thank"))
      return "💖 You’re welcome! I’m always here to help.";

    /* ================= DEFAULT ================= */
    return "🤖 I can help with orders, returns, coupons, skincare, makeup, fashion & shopping tips. Try asking me!";
  };

  const sendMessage = () => {
    if (!input.trim()) return;

    const userText = input;

    setMessages((prev) => [...prev, { from: "user", text: userText }]);
    setInput("");

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { from: "bot", text: botReply(userText) }
      ]);
    }, 600);
  };

  return (
    <>
      {/* Floating Chat Button */}
      <div className="chatbot-btn" onClick={() => setOpen(!open)}>
        🤖
      </div>

      {/* Chat Window */}
      {open && (
        <div className="chatbot-window">
          <div className="chatbot-header">
            GlowBee 🤖
            <span onClick={() => setOpen(false)} style={{ cursor: "pointer" }}>
              ✖
            </span>
          </div>

          <div className="chatbot-body">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`chat-msg ${m.from === "bot" ? "bot" : "user"}`}
              >
                {m.text}
              </div>
            ))}
          </div>

          <div className="chatbot-input">
            <input
              type="text"
              placeholder="Type your question..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            />
            <button type="button" onClick={sendMessage}>
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
}
