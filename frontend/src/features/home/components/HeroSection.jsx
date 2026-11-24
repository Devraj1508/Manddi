
function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="hero-tagline">
          YOUR LOCAL MARKET, DIGITALLY CONNECTED
        </p>

        <h1>
          Discover Products.
          <br />
          Explore Local Markets.
        </h1>

        <p className="hero-description">
          Find products from local shops, compare prices,
          explore them in 3D and locate the exact shop.
        </p>

        <div className="hero-search">
          <input
            type="text"
            placeholder="Search products, shops..."
          />

          <button>Search</button>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
