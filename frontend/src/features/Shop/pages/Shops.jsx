
import ShopMap from "../components/Shopmap";

function Shops() {
  return (
    <div className="shops-page">
      <section className="shops-header">
        <p>FIND YOUR LOCAL SHOPS</p>
        <h1>Explore Nearby Markets</h1>
        <span>
          Discover local shops and find their exact locations.
        </span>
      </section>

      <section className="shops-map-section">
        <h2>Market Locations</h2>
        <ShopMap />
      </section>
    </div>
  );
}

export default Shops;
