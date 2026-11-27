import { Routes, Route } from "react-router-dom";
import MainLayout from "../layout/Mainlayout";
import Home from "../../features/home/pages/Home";
import Shops from "../../features/Shop/pages/Shops";
import ShopDetails from "../../features/Shop/pages/ShopDetails";
import ProductDetails from "../../features/product/pages/ProductDetails";
import SellerDashboard from "../../Dashboard/pages/SellerDashboard";

function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/shops" element={<Shops />} />
        <Route path="/shops/:id" element={<ShopDetails />} />

        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="/seller/dashboard" element={<SellerDashboard />}/>
      </Route>
    </Routes>
  );
}

export default AppRoutes;