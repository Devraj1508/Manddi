import { Link, useSearchParams } from "react-router-dom";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
} from "react-leaflet";

import { useEffect } from "react";
import "leaflet/dist/leaflet.css";

function MapFocus({ shop }) {
  const map = useMap();

  useEffect(() => {
    if (shop) {
      map.flyTo(shop.position, 18);
    }
  }, [shop, map]);

  return null;
}

function ShopMap() {
  const [searchParams] = useSearchParams();
  const selectedShop = searchParams.get("shop");

  const shops = [
  {
    id: 1,
    name: "Raj Electronics",
    position: [28.6139, 77.2090],
    shopNumber: "G-12",
    market: "Sadar Bazaar",
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400",
  },
  {
    id: 2,
    name: "City Electronics",
    position: [28.6145, 77.2100],
    shopNumber: "F-08",
    market: "Sadar Bazaar",
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400",
  },
  {
    id: 3,
    name: "Sharma Footwear",
    position: [28.6130, 77.2105],
    shopNumber: "G-15",
    market: "Sadar Bazaar",
    category: "Footwear",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
  },
];

  const activeShop = shops.find(
    (shop) => shop.name === selectedShop
  );

  return (
    <div className="shop-map">
      <MapContainer
        center={[28.6139, 77.2090]}
        zoom={16}
        style={{ height: "400px", width: "100%" }}
      >
        <TileLayer
          attribution="&copy; OpenStreetMap"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapFocus shop={activeShop} />

        {shops.map((shop) => (
          <Marker key={shop.id} position={shop.position}>
           <Popup>
  <div className="w-52">

    <img
      src={shop.image}
      alt={shop.name}
      className="w-full h-28 object-cover rounded"
    />

    <h3 className="font-bold mt-2">
      {shop.name}
    </h3>

    <p>Shop No: {shop.shopNumber}</p>
    <p>Market: {shop.market}</p>
    <p>Category: {shop.category}</p>

    <Link
      to={`/shops/${shop.id}`}
      className="text-blue-600 underline"
    >
      View Shop
    </Link>

  </div>
  </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}

export default ShopMap;
