import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Dashboard from "../pages/Dashboard";
import Clients from "../pages/Clients";
import Products from "../pages/Products";

function AppRoutes() {
  return (
    <BrowserRouter>
        <MainLayout>


     <Routes>
        
        <Route path="/" element={<Dashboard />} />

        <Route path="clients" element={<Clients />} />

        <Route path="products" element={<Products />} />

      </Routes>
    
    </MainLayout>
    </BrowserRouter>
  );
}

export default AppRoutes;