import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "../pages/Home";
import Dashbored from "../pages/Dashbored";
import Order from "../pages/Order";
import Customers from "../pages/Customers";
import SystemLadger from "../pages/SystemLadger";
import AdminDashboard from "../pages/admin/AdminDashboard";
import AddUser from "../pages/admin/AddUser";
import Admin from "../pages/admin/Admin";
import AddProduct from "../pages/admin/AddProduct";
import ProtectAdminRoute from "../components/protection/ProtectAdminRoute";
import AddCategory from "../pages/admin/AddCategory";
import AddSubCategory from "../pages/admin/AddSubCategory";
import CustomerDetails from "../pages/CustomerDetails";

export default function ReceptionRoute() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route
        path="/dashboard"
        element={
          <ProtectAdminRoute roles={["reception", "admin"]}>
            <Dashbored />
          </ProtectAdminRoute>
        }
      ></Route>
      <Route
        path="/orders"
        element={
          <ProtectAdminRoute roles={["reception", "admin"]}>
            <Order />
          </ProtectAdminRoute>
        }
      />
      <Route
        path="/customers"
        element={
          <ProtectAdminRoute roles={["reception", "admin"]}>
            <Customers />
          </ProtectAdminRoute>
        }
      />
      <Route
        path="/customerDetails/:id"
        element={
          <ProtectAdminRoute roles={["reception", "admin"]}>
            <CustomerDetails />
          </ProtectAdminRoute>
        }
      />
      <Route
        path="/ladger"
        element={
          <ProtectAdminRoute roles={["reception", "admin"]}>
            <SystemLadger />
          </ProtectAdminRoute>
        }
      />

      {/*Admin Routes  */}

      <Route
        path="/admin"
        element={
          <ProtectAdminRoute roles={["admin"]}>
            <Admin />
          </ProtectAdminRoute>
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="addUser" element={<AddUser />} />
        <Route path="addProduct" element={<AddProduct />} />
        <Route path="addCategory" element={<AddCategory />} />
        <Route path="addSubCategory" element={<AddSubCategory />} />
      </Route>
      <Route path="/unauthorized" element={<h2>Access Denied</h2>} />
    </Routes>
  );
}
