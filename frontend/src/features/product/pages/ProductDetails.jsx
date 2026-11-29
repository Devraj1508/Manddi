import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import products from "../Data/productData";
import "./ProductDetails.css";
import Product3DViewer from "../components/Product3Dviewer";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [filter, setFilter] = useState("all");

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return <h2>Product Not Found</h2>;
  }

 const availableOffers = product.offers.filter(
  (offer) => offer.available
);

const lowestPrice = availableOffers.length
  ? Math.min(...availableOffers.map((offer) => offer.price))
  : null;

  const sortedOffers = [...product.offers].sort(
  (a, b) => a.price - b.price
);

const filteredOffers = sortedOffers.filter((offer) => {
  if (filter === "in-stock") return offer.available;
  if (filter === "out-stock") return !offer.available;

  return true;
});

  return (
    <div className="product-details">
 
      <div className="product-breadcrumb">
        Home / Products / {product.name}
      </div>

      <div style={{ marginTop: "50px" }}>
     <h2>3D Product Preview</h2>
     {product.model3D ? (
    <Product3DViewer modelPath={product.model3D} />
    ) : (
      <img
      src={product.image}
      alt={product.name}
      className="product-fallback-image"
      />
       )}
       </div>

      <div className="product-main">

        <div className="product-details-image">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="product-details-info">

          <span className="product-tag">
            DU KAAN360 MARKETPLACE
          </span>

          <h1>{product.name}</h1>

          <p className="product-subtitle">
            Compare prices from local shops and find
            the best deal near you.
          </p>

          <div className="product-best-price">
            <span>Best available price</span>
           <h2>{lowestPrice !== null ? `₹${lowestPrice}` : "Unavailable"}</h2>
            <p>Compare offers from {product.offers.length} shops</p>
          </div>

          <button
            className="product-view-shops"
            onClick={() =>
              document.getElementById("shop-list").scrollIntoView({
                behavior: "smooth"
              })
            }
          >
            Explore Shop Offers ↓
          </button>

          <div className="product-benefits">
            <span>✓ Local shop prices</span>
            <span>✓ Real shop locations</span>
            <span>✓ Compare before visiting</span>
          </div>

        </div>
      </div>

      <section className="product-shops-section" id="shop-list">

        <div className="shops-heading">
          <div>
            <span className="section-label">PRICE COMPARISON</span>
            <h2>Available at Local Shops</h2>
            <p>Choose a shop based on price and availability.</p>
          </div>

          <span className="shop-count">
            {product.offers.length} Shops
          </span>
        </div>


        
<div className="price-filters">
  <button
    className={filter === "all" ? "active-filter" : ""}
    onClick={() => setFilter("all")}
  >
    All Shops
  </button>

  <button
    className={filter === "in-stock" ? "active-filter" : ""}
    onClick={() => setFilter("in-stock")}
  >
    In Stock
  </button>

  <button
    className={filter === "out-stock" ? "active-filter" : ""}
    onClick={() => setFilter("out-stock")}
  >
    Out of Stock
  </button>
</div>


        <div className="product-shop-list">

          {filteredOffers.map((offer) => (

            <div className="product-shop-card" key={offer.id}>

              <div className="shop-card-main">

                <div className="shop-icon">
                  {offer.shopName.charAt(0)}
                </div>

                <div className="shop-card-info">
                  <h3>{offer.shopName}</h3>

                  <span className={
                    offer.available
                      ? "stock-status in-stock"
                      : "stock-status out-stock"
                  }>
                    {offer.available ? "In Stock" : "Out of Stock"}
                  </span>

                  <p>
                    {offer.market}, Block {offer.block}
                  </p>

                  <p>
                    {offer.floor} | Shop No. {offer.shopNumber}
                  </p>
                </div>

              </div>

              <div className="shop-card-action">

                <h3>₹{offer.price}</h3>

                {offer.available &&
                offer.price === lowestPrice && (
                <span className="best-deal">
                ★ Cheapest Available
                </span>
                )}

                <button
                  onClick={() =>
                    navigate(
                      `/shops?shop=${encodeURIComponent(offer.shopName)}`
                    )
                  }
                >
                  View Location
                </button>

              </div>

            </div>

          ))}

        </div>

      </section>

    </div>
  );
}

export default ProductDetails;
