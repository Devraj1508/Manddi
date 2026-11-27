
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function ProductCard({ product }) {
  const [showPrices, setShowPrices] = useState(false);

  const lowestPrice = Math.min(
    ...product.offers.map((offer) => offer.price)
  );
  const navigate = useNavigate();

  return (
    <div className="product-card">

      <div className="product-image">
        <img src={product.image} alt={product.name} />
      </div>

      <div className="product-info">
        <h3>{product.name}</h3>

        <p className="product-price">
          From ₹{lowestPrice}
        </p>

        <p className="product-shop">
          Available at {product.offers.length} shops
        </p>

        <button
        className="compare-btn"
        onClick={() => navigate(`/products/${product.id}`)}
        >
       View Details
       </button>

        <button
          className="compare-btn"
          onClick={() => setShowPrices(!showPrices)}
        >
          {showPrices ? "Hide Prices" : "Compare Prices"}
        </button>

        {showPrices && (
          <div className="price-comparison">
            <h4>Available Shops</h4>

            {product.offers.map((offer) => (
              <div className="shop-offer" key={offer.id}>

                <button
                  className="view-shop-btn"
                  onClick={() =>
                    navigate(`/shops?shop=${encodeURIComponent(offer.shopName)}`)
                   }
                   >
                   View Shop Location
               </button>

                <div>
                  <strong>{offer.shopName}</strong>

                  <p>
                    {offer.available ? "In Stock" : "Out of Stock"}
                  </p>

                  <p className="shop-location">
                    {offer.market}, Block {offer.block}
                  </p>

                  <p className="shop-location">
                    {offer.floor} | Shop No. {offer.shopNumber}
                  </p>
                </div>

                <span>₹{offer.price}</span>

              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}

export default ProductCard;
