
import { useParams, Link } from "react-router-dom";

function ShopDetails() {
  const { id } = useParams();

  const shops = [
    {
      id: 1,
      name: "Raj Electronics",
      shopNumber: "G-12",
      market: "Sadar Bazaar",
      category: "Electronics",
    },
    {
      id: 2,
      name: "City Electronics",
      shopNumber: "F-08",
      market: "Sadar Bazaar",
      category: "Electronics",
    },
    {
      id: 3,
      name: "Sharma Footwear",
      shopNumber: "G-15",
      market: "Sadar Bazaar",
      category: "Footwear",
    },
  ];

  const shop = shops.find(
    (item) => item.id === Number(id)
  );

  if (!shop) {
    return <h2>Shop not found</h2>;
  }

  return (
    <div className="p-8">
      <Link to="/shops">← Back to Markets</Link>

      <h1 className="text-3xl font-bold mt-6">
        {shop.name}
      </h1>

      <p>Shop Number: {shop.shopNumber}</p>
      <p>Market: {shop.market}</p>
      <p>Category: {shop.category}</p>
    </div>
  );
}

export default ShopDetails;
