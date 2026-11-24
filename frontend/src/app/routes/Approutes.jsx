
import { Routes, Route } from "react-router-dom";
import MainLayout from "../layout/Mainlayout";
import Home from "../../features/home/pages/Home";
import Shops from "../../features/Shop/pages/Shops";
import ShopDetails from "../../features/Shop/pages/ShopDetails";
function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/shops" element={<Shops />} />
        <Route path="/shops/:id" element={<ShopDetails />} />
      </Route>
    </Routes>
  );
}

export default AppRoutes;
