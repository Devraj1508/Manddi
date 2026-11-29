
import { useState } from "react";
import { useSearchParams } from "react-router-dom";

import ProductGrid from "../components/Productgrid";
import products from "../Data/productData";
import "./Product.css";

function Products() {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");

  const [searchParams, setSearchParams] = useSearchParams();

  const category = searchParams.get("category") || "All";

  const categories = [
    "All",
    ...new Set(products.map((product) => product.category).filter(Boolean)),
  ];

  // Search and category filtering
  let filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  // Sort by lowest shop price
  if (sort === "low-high") {
    filteredProducts.sort((a, b) => {
      const priceA = Math.min(...a.offers.map((offer) => offer.price));
      const priceB = Math.min(...b.offers.map((offer) => offer.price));
      return priceA - priceB;
    });
  } else if (sort === "high-low") {
    filteredProducts.sort((a, b) => {
      const priceA = Math.min(...a.offers.map((offer) => offer.price));
      const priceB = Math.min(...b.offers.map((offer) => offer.price));
      return priceB - priceA;
    });
  }

  function handleCategoryChange(e) {
    const selected = e.target.value;

    if (selected === "All") {
      setSearchParams({});
    } else {
      setSearchParams({ category: selected });
    }
  }

  return (
    <div className="products-page">
      <h1>
        {category === "All" ? "Explore Products" : `${category} Products`}
      </h1>

      <p>
        {category === "All"
          ? "Discover products from your local markets."
          : `Explore ${category} products from local shops.`}
      </p>

      <div className="product-controls">
        <input
          type="text"
          placeholder={`Search ${category === "All" ? "products" : category + " products"}...`}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={category} onChange={handleCategoryChange}>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="default">Sort by Price</option>
          <option value="low-high">Price: Low to High</option>
          <option value="high-low">Price: High to Low</option>
        </select>
      </div>

      <p>{filteredProducts.length} products found</p>

      {filteredProducts.length > 0 ? (
        <ProductGrid products={filteredProducts} />
      ) : (
        <p className="no-products">
          No products found in this category.
        </p>
      )}
    </div>
  );
}

export default Products;
