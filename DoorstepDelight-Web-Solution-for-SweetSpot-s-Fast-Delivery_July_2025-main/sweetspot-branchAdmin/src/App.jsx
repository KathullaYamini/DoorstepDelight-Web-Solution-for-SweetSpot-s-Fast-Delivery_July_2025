// src/App.jsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import AdminDashboard from './pages/AdminDashboard';
import Orders from './pages/Orders';
import Products from './pages/Products';
import AddProduct from './pages/AddProduct';
import Customers from './pages/Customers';
import Feedback from './pages/Feedback';
import Offers from './pages/Offers';
import Delivery from './pages/Delivery';

import Settings from './pages/Settings';
import ProfilePage from './pages/ProfilePage';
import Layout from './components/admin/layout/Layout';

import Cake from "./components/cake_admin_analytics";

import LoginPage from './pages/LoginPage';
import InquiriesDisplayBranchAdmin from './pages/InquiriesDisplayBranchAdmin';
const App = () => {
  const RequireAuth = ({ children }) => {
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  return isLoggedIn ? children : <LoginPage />;
};
  return (
    <Routes>      
      <Route path="/login" element={<LoginPage />} />
      <Route path="/" element={
        <RequireAuth>
          <Layout />
        </RequireAuth>
      }>
        <Route index element={<AdminDashboard />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="orders" element={<Orders />} />
        <Route path="products" element={<Products />} />
        
        <Route path="customers" element={<Customers />} />
        <Route path="feedback" element={<Feedback />} />
        <Route path="inquiries" element={<InquiriesDisplayBranchAdmin />} />
        <Route path="offers" element={<Offers />} />
        <Route path="delivery" element={<Delivery />} />
        <Route path="analytics" element={<Cake />} />
       
        <Route path="settings" element={<Settings />} />
        <Route path="profile" element={<ProfilePage />} />
       
      </Route>
    </Routes>
  );
};

export default App;
