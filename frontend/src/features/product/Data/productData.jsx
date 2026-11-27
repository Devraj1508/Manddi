
const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
    model3D: "/models/headphones.glb",
    offers: [
      {
        id: 1,
        shopName: "Raj Electronics",
        price: 1499,
        available: true,
        market: "Sadar Bazaar",
        block: "A",
        floor: "Ground Floor",
        shopNumber: "G-12",
      },
      {
        id: 2,
        shopName: "City Electronics",
        price: 1299,
        available: true,
        market: "Sadar Bazaar",
        block: "B",
        floor: "First Floor",
        shopNumber: "F-08",
      },
    ],
  },
  {
    id: 2,
    name: "Running Shoes",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    model3D: "/models/red-sneaker.glb",
    offers: [
      {
        id: 1,
        shopName: "Sharma Footwear",
        price: 1999,
        available: true,
        market: "Sadar Bazaar",
        block: "A",
        floor: "Ground Floor",
        shopNumber: "G-15",
      },
      {
        id: 2,
        shopName: "Walk Style",
        price: 1799,
        available: false,
        market: "Sadar Bazaar",
        block: "C",
        floor: "First Floor",
        shopNumber: "F-21",
      },
    ],
  },
  {
    id: 3,
    name: "Smart Watch",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
    model3D: "/models/wristwatch.glb",
    offers: [
      {
        id: 1,
        shopName: "Raj Electronics",
        price: 2499,
        available: true,
        market: "Sadar Bazaar",
        block: "A",
        floor: "Ground Floor",
        shopNumber: "G-12",
      },
    ],
  },
];

export default products;
