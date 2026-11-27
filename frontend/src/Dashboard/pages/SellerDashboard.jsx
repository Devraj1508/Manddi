
import { useState } from "react";

import SellerSidebar from "../components/seller/Sellersidebar";
import SellerNavbar from "../components/seller/SellerNavbar";
import DashboardStats from "../components/seller/DashBoardStats";
import AddProduct from "../components/seller/Addproduct";
import ManageProducts from "../components/seller/ManageProduct";
import ShopProfile from "../components/seller/ShopProfile";
import Orders from "../components/seller/Order";

import {
  ProductProvider,
  useProducts
} from "../../app/context/ProductContext";

import "../styles/SellerDashboard.css";



function DashboardHome({ activeTab, setActiveTab }) {
  const { products } = useProducts();

  const recentProducts = [...products].reverse().slice(0, 4);

  return (
    <>
      <div className="seller-heading">
        <h1>{activeTab}</h1>
        <p>Welcome back! Manage your shop from here.</p>
      </div>

      <div className="dashboard-actions">
        <button onClick={() => setActiveTab("Add Product")}>
          + Add Product
        </button>

        <button onClick={() => setActiveTab("My Products")}>
          View All Products
        </button>

        <button onClick={() => setActiveTab("Orders")}>
          View All Orders
        </button>
      </div>

      <DashboardStats />

      <section className="recent-products">
        <h2>Recent Products</h2>

        {recentProducts.length === 0 ? (
          <p>No products added yet. Start by adding your first product!</p>
        ) : (
          <div className="recent-products-grid">
            {recentProducts.map((product) => (
              <div className="recent-product-card" key={product.id}>
                {product.image ? (
                  <img src={product.image} alt={product.name} />
                ) : (
                  <div className="recent-product-placeholder">
                    No Image
                  </div>
                )}

                <div className="recent-product-info">
                  <h3>{product.name}</h3>
                  <p>{product.category}</p>

                  <div className="recent-product-details">
                    <span>₹{product.price}</span>
                    <span>Stock: {product.stock}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}


function SellerDashboardContent() {
  const [activeTab, setActiveTab] = useState("Dashboard");

  return (
    <div className="seller-dashboard">

      <SellerSidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <main className="seller-main">

        <SellerNavbar />

        <div className="seller-content">

          {activeTab === "Add Product" ? (
            <AddProduct />
          ) : activeTab === "My Products" ? (
            <ManageProducts />
          ) : activeTab === "Shop Profile" ? (
            <ShopProfile />
          ) : activeTab === "Orders" ? (
            <Orders />
          ) : (
           <DashboardHome
           activeTab={activeTab}
           setActiveTab={setActiveTab}
           />
          )}

        </div>

      </main>

    </div>
  );
}


function SellerDashboard() {
  return (
    <ProductProvider>
      <SellerDashboardContent />
    </ProductProvider>
  );
}

export default SellerDashboard;
