
import { Routes, Route } from "react-router-dom";
import MainLayout from "../layout/Mainlayout";

import Home from "../../features/home/pages/Home";
import Shops from "../../features/Shop/pages/Shops";
import ShopDetails from "../../features/Shop/pages/ShopDetails";

import ProductDetails from "../../features/product/pages/ProductDetails";
import Products from "../../features/product/pages/product";

import SellerDashboard from "../../Dashboard/pages/SellerDashboard";
import Login from "../../features/Auth/Pages/Login";
import Register from "../../features/Auth/Pages/Register";

function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />

        <Route path="/shops" element={<Shops />} />
        <Route path="/shops/:id" element={<ShopDetails />} />

        {/* Product Routes */}
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetails />} />

        <Route
          path="/seller/dashboard"
          element={<SellerDashboard />}
        />
      </Route>
      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
    </Routes>
  );
}

export default AppRoutes;
