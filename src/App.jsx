import React from "react";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import ProductsPage from "./pages/ProductsPage";
import AddProductPage from "./pages/AddProductPage";
import SellProduct from "./components/SellProduct";
import "./App.css";

function Navbar() {
  const navigate = useNavigate();

  return   (
    <div className="center">
    <div className="navbar">
      <button onClick={() => navigate("/")}>Dashboard</button>
      <button onClick={() => navigate("/products")}>Products</button>
      <button onClick={() => navigate("/add")}>Add Product</button>
      <button onClick={() => navigate("/sell")}>Sell Product</button>
    </div>
    </div>
  );
}

function Header() {
  return (
    <div className="header">
      <h1>🏬 Amazon Warehouse Management System</h1>
      <p>Manage your inventory efficiently and track stock in real time.</p>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
  <div className="main-wrapper">
    <Navbar />
    <Header />
    <div className="container">
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/add" element={<AddProductPage />} />
        <Route path="/sell" element={<SellProduct />} />
      </Routes>
    </div>
  </div>
</BrowserRouter>

  );
}

export default App;
