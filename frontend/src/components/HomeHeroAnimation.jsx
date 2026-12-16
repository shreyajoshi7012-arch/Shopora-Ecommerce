import "./HomeHeroAnimation.css";

export default function HomeHeroAnimation() {
  return (
    <div className="hero-wrapper">

      {/* ☁️ CLOUDS */}
      <div className="cloud c1"></div>
      <div className="cloud c2"></div>
      <div className="cloud c3"></div>
      <div className="cloud c4"></div>

      {/* ✨ SPARKLES */}
      <span className="sparkle s1">✨</span>
      <span className="sparkle s2">✨</span>
      <span className="sparkle s3">✨</span>
      <span className="sparkle s4">✨</span>
      <span className="sparkle s5">✨</span>
      <span className="sparkle s6">✨</span>
      <span className="sparkle s7">✨</span>
      <span className="sparkle s8">✨</span>

      {/* 💗 FLOATING HEARTS */}
      <span className="heart h1">💗</span>
      <span className="heart h2">💖</span>
      <span className="heart h3">💕</span>
      <span className="heart h4">💗</span>
      <span className="heart h5">💖</span>
      <span className="heart h6">💕</span>
      <span className="heart h7">💗</span>
      <span className="heart h8">💖</span>
      <span className="heart h9">💕</span>

      {/* SECTION 1 */}
      <div className="hero-section">
        <div className="hero-icon float">🛍️</div>
        <h1 className="hero-title">
          Welcome to <span>Shopora</span>
        </h1>
      </div>

      {/* SECTION 2 */}
      <div className="hero-section">
        <div className="hero-icons-row">
          <span className="float">👗</span>
          <span className="float delay1">🧸</span>
          <span className="float delay2">💄</span>
          <span className="float delay3">📱</span>
        </div>
        <h2 className="hero-subtitle">
          Your happy place for shopping ✨
        </h2>
      </div>

      {/* SECTION 3 */}
      <div className="hero-section">
        <div className="hero-cart float">🛒</div>
        <p className="hero-text">
          Fashion • Beauty • Gadgets • Toys
        </p>
      </div>

      {/* SECTION 4 */}
      <div className="hero-section">
        <h2 className="hero-final">
          Shop Smart. Shop Happy 😊
        </h2>
      </div>

    </div>
  );
}
