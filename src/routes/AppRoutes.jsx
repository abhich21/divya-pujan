import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "../Pages/Home/Home";
import About from "../pages/About/About";
import Products from "../pages/Products/Products";
import Trending from "../pages/Trending/Trending";
import Cart from "../pages/Cart/Cart";
import Checkout from "../pages/Checkout/Checkout";
import Profile from "../pages/Profile/Profile";
import Login from "../pages/Auth/Login";
import Register from "../pages/Auth/Register";
import BrahmanDashboard from "../pages/Brahman/BrahmanDashboard";
import BrahmanEnroll from "../pages/Brahman/BrahmanEnroll";
import AdminDashboard from "../pages/Admin/AdminDashboard";
import ManageProducts from "../pages/Admin/ManageProducts";
import ManageBrahmans from "../pages/Admin/ManageBrahmans";
import NotFound from "../pages/NotFound";
import PoojaDetails from "../Pages/Pooja/PoojaDetails";
import ProductDetail from "../Pages/ProductDetail/ProductDetail";
import Services from "../Pages/Services/Services";
import CollectionPage from "../Pages/CollectionPage/CollectionPage";

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/about" element={<About />} />
    <Route path="/services" element={<Services />} />
    <Route path="/products" element={<Products />} />
    <Route path="/product/:id" element={<ProductDetail />} />
    <Route path="/collection/:category" element={<CollectionPage />} />
    <Route path="/trending" element={<Trending />} />
    <Route path="/cart" element={<Cart />} />
    <Route path="/checkout" element={<Checkout />} />
    <Route path="/profile" element={<Profile />} />
    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} />
    <Route path="/brahman/dashboard" element={<BrahmanDashboard />} />
    <Route path="/brahman/enroll" element={<BrahmanEnroll />} />
    <Route path="/admin/dashboard" element={<AdminDashboard />} />
    <Route path="/admin/products" element={<ManageProducts />} />
    <Route path="/admin/brahmans" element={<ManageBrahmans />} />
    <Route path="/pooja/:poojaId" element={<PoojaDetails />} />
    <Route path="*" element={<NotFound />} />
  </Routes>
);



export default AppRoutes;
