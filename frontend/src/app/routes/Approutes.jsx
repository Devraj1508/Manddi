
import { Routes, Route, Navigate, Outlet, useLocation } from "react-router-dom";
import MainLayout from "../layout/Mainlayout";
import { useAuth } from "../context/AuthContext";

import Home from "../../features/home/pages/Home";
import Shops from "../../features/Shop/pages/Shops";
import ShopDetails from "../../features/Shop/pages/ShopDetails";

import ProductDetails from "../../features/product/pages/ProductDetails";
import Products from "../../features/product/pages/product";

import SellerDashboard from "../../Dashboard/pages/SellerDashboard";
import Login from "../../features/Auth/Pages/Login";
import Register from "../../features/Auth/Pages/Register";

// Only authenticated sellers can access the dashboard
function SellerRoute() {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <p>Checking authentication...</p>;
  }

  // Not logged in
  if (!user) {
    return (
      <Navigate
        to="/login"
        state={{ from: location }}
        replace
      />
    );
  }

  // Logged in, but not a seller
  if (user.role !== "seller") {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}

function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />

        <Route path="/shops" element={<Shops />} />
        <Route path="/shops/:id" element={<ShopDetails />} />

        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetails />} />

        {/* Seller-only routes */}
        <Route element={<SellerRoute />}>
          <Route
            path="/seller/dashboard"
            element={<SellerDashboard />}
          />
        </Route>
      </Route>

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
    </Routes>
  );
}

export default AppRoutes;
