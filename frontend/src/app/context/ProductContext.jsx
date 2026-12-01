
import { createContext, useContext, useEffect, useState } from "react";

const ProductContext = createContext();

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// Convert backend product format into frontend-friendly format
function formatProduct(product) {
  return {
    ...product,
    id: product._id,
    image: product.images?.[0] || ""
  };
}

export function ProductProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch all products from backend
  async function fetchProducts() {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_URL}/products`, {
        method: "GET",
        credentials: "include"
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to fetch products");
      }

      setProducts((result.products || []).map(formatProduct));

    } catch (error) {
      setError(error.message);
      console.error("Fetch Products Error:", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  // Add Product through backend
  async function addProduct(newProduct) {
    try {
      setError("");

      const productData = {
        name: newProduct.name,
        category: newProduct.category,
        description: newProduct.description,
        price: Number(newProduct.price),
        stock: Number(newProduct.stock),
        images: newProduct.images ||
          (newProduct.image ? [newProduct.image] : []),
        model3D: newProduct.model3D || newProduct.model || ""
      };

      const response = await fetch(`${API_URL}/products`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(productData)
      });

      const result = await response.json();
if (!response.ok) {
  const errorMessage = Array.isArray(result.message)
    ? result.message.join(", ")
    : result.message || "Failed to add product";

  throw new Error(errorMessage);
}

      await fetchProducts();

      return result;

    } catch (error) {
      setError(error.message);
      console.error("Add Product Error:", error);
      throw error;
    }
  }

  // Delete Product (frontend only for now)
  function deleteProduct(id) {
    setProducts((previous) =>
      previous.filter((product) => product.id !== id)
    );
  }

  // Update Product (frontend only for now)
  function updateProduct(id, updatedData) {
    setProducts((previous) =>
      previous.map((product) =>
        product.id === id
          ? { ...product, ...updatedData }
          : product
      )
    );
  }

  // Existing Orders functionality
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

  function addOrder(newOrder) {
    setOrders((previous) => [
      ...previous,
      {
        ...newOrder,
        id: newOrder.id || `ORD${Date.now()}`
      }
    ]);
  }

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
        loading,
        error,
        fetchProducts,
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
