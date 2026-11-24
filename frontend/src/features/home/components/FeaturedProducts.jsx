
import ProductGrid from "../../product/components/Productgrid";
import products from "../../product/Data/productData";

function FeaturedProducts() {
  return (
    <section className="featured-products">
      <div className="featured-header">
        <div>
          <p>EXPLORE OUR COLLECTION</p>
          <h2>Featured Products</h2>
        </div>

        <p>Discover products from your local shops.</p>
      </div>

      <ProductGrid products={products} />
    </section>
  );
}

export default FeaturedProducts;
