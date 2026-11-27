
import { createContext, useContext, useState } from "react";

const ProductContext = createContext();

export function ProductProvider({ children }) {

  // Products
  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Wireless Headphones",
      category: "Electronics",
      description: "Premium wireless headphones",
      price: 1500,
      stock: 12,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200"
    },
    {
      id: 2,
      name: "Sports Shoes",
      category: "Footwear",
      description: "Comfortable sports shoes",
      price: 2200,
      stock: 5,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200"
    },
    {
      id: 3,
      name: "Wrist Watch",
      category: "Fashion",
      description: "Classic wrist watch",
      price: 1800,
      stock: 0,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200"
    }
  ]);

  // Orders
  const [orders, setOrders] = useState([
    {
      id: "ORD001",
      customer: "Rahul Sharma",
      product: "Wireless Headphones",
      date: "2026-11-25",
      amount: 1500,
      status: "Pending"
    },
    {
      id: "ORD002",
      customer: "Aman Kumar",
      product: "Sports Shoes",
      date: "2026-11-24",
      amount: 2200,
      status: "Confirmed"
    },
    {
      id: "ORD003",
      customer: "Priya Singh",
      product: "Wrist Watch",
      date: "2026-11-23",
      amount: 1800,
      status: "Delivered"
    },
    {
      id: "ORD004",
      customer: "Vikas Gupta",
      product: "Smartphone",
      date: "2026-11-22",
      amount: 15000,
      status: "Processing"
    }
  ]);

  // Add Product
  function addProduct(newProduct) {
    setProducts((previous) => [
      ...previous,
      {
        ...newProduct,
        id: Date.now()
      }
    ]);
  }

  // Delete Product
  function deleteProduct(id) {
    setProducts((previous) =>
      previous.filter((product) => product.id !== id)
    );
  }

  // Update Product
  function updateProduct(id, updatedData) {
    setProducts((previous) =>
      previous.map((product) =>
        product.id === id
          ? { ...product, ...updatedData }
          : product
      )
    );
  }

  // Add Order
  function addOrder(newOrder) {
    setOrders((previous) => [
      ...previous,
      {
        ...newOrder,
        id: newOrder.id || `ORD${Date.now()}`
      }
    ]);
  }

  // Update Order Status
  function updateOrderStatus(id, newStatus) {
    setOrders((previous) =>
      previous.map((order) =>
        order.id === id
          ? { ...order, status: newStatus }
          : order
      )
    );
  }

  return (
    <ProductContext.Provider
      value={{
        products,
        addProduct,
        deleteProduct,
        updateProduct,
        orders,
        addOrder,
        updateOrderStatus
      }}
    >
      {children}
    </ProductContext.Provider>
  );
}

export function useProducts() {
  return useContext(ProductContext);
}
