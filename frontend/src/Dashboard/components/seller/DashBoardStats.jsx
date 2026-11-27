
import { useProducts } from "../../../app/context/ProductContext";

function DashboardStats() {
  const { products } = useProducts();

  const totalProducts = products.length;

  // Products with stock of 5 or less
  const lowStock = products.filter(
    (product) => Number(product.stock) <= 5
  ).length;

  const stats = [
    { title: "Total Products", value: totalProducts },
    { title: "Active Orders", value: 8 },
    { title: "Shop Views", value: 156 },
    { title: "Low Stock", value: lowStock }
  ];

  return (
    <div className="dashboard-stats">
      {stats.map((item) => (
        <div className="stat-card" key={item.title}>
          <p>{item.title}</p>
          <h2>{item.value}</h2>
        </div>
      ))}
    </div>
  );
}

export default DashboardStats;
