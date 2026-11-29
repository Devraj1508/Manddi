
import { useParams, Link } from "react-router-dom";
import shops from "../Data/ShopData";

function ShopDetails() {
  const { id } = useParams();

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

      <img
        src={shop.image}
        alt={shop.name}
        style={{
          width: "300px",
          height: "200px",
          objectFit: "cover",
          marginTop: "20px",
          borderRadius: "10px",
        }}
      />

      <div style={{ marginTop: "20px" }}>
        <p>Shop Number: {shop.shopNumber}</p>
        <p>Market: {shop.market}</p>
        <p>Block: {shop.block}</p>
        <p>Floor: {shop.floor}</p>
        <p>Category: {shop.category}</p>
      </div>

      <Link
        to={`/shops?shop=${encodeURIComponent(shop.name)}`}
        style={{
          display: "inline-block",
          marginTop: "20px",
          color: "blue",
          textDecoration: "underline",
        }}
      >
        View on Map
      </Link>
    </div>
  );
}

export default ShopDetails;
