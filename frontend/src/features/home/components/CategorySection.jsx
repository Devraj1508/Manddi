
import { Link } from "react-router-dom";
import CategoryCard from "./CategoryCard";

function CategorySection() {
  const categories = [
    {
      id: 1,
      name: "Fashion",
      icon: "👕",
      description: "Clothing and trends",
    },
    {
      id: 2,
      name: "Electronics",
      icon: "📱",
      description: "Gadgets and devices",
    },
    {
      id: 3,
      name: "Footwear",
      icon: "👟",
      description: "Shoes and sandals",
    },
    {
      id: 4,
      name: "Home & Kitchen",
      icon: "🏠",
      description: "Everyday essentials",
    },
    {
      id: 5,
      name: "Beauty",
      icon: "💄",
      description: "Beauty and skincare",
    },
    {
      id: 6,
      name: "Accessories",
      icon: "⌚",
      description: "Style accessories",
    },
  ];

  return (
    <section className="category-section">
      <div className="category-heading">
        <h2>Shop by Category</h2>
        <p>Explore products from your favourite categories</p>
      </div>

      <div className="category-grid">
        {categories.map((category) => (
          <Link
            key={category.id}
            to={`/products?category=${encodeURIComponent(category.name)}`}
            style={{
              textDecoration: "none",
              color: "inherit",
              display: "block",
            }}
          >
            <CategoryCard category={category} />
          </Link>
        ))}
      </div>
    </section>
  );
}

export default CategorySection;
