import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// AUTH
import Login from "../pages/auth/login";
import Register from "../pages/auth/register";

// LAYOUT + ROUTE GUARD
import ProtectedRoute from "./protectedroute";
import AppLayout from "../applayout";
import ChangePassword from "../pages/common/changepassword";

// ADMIN
import Dashboard from "../pages/admin/dashboard";
import Users from "../pages/admin/users";
import Stores from "../pages/admin/stores";

// USER
import UserStores from "../pages/user/stores";
import StoreDetails from "../pages/user/storedetails";

// OWNER
import OwnerDashboard from "../pages/owner/dashboard";

const AppRoutes = () => {
  return (
    <BrowserRouter>

      <Routes>

        {/* ================= DEFAULT ROUTE ================= */}
        <Route path="/" element={<Navigate to="/login" />} />

        {/* ================= AUTH ================= */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* ================= ADMIN ================= */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute role="admin">
              <AppLayout>
                <Dashboard />
              </AppLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/users"
          element={
            <ProtectedRoute role="admin">
              <AppLayout>
                <Users />
              </AppLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/stores"
          element={
            <ProtectedRoute role="admin">
              <AppLayout>
                <Stores />
              </AppLayout>
            </ProtectedRoute>
          }
        />

        {/* ================= USER ================= */}
        <Route
          path="/user/stores"
          element={
            <ProtectedRoute role="user">
              <AppLayout>
                <UserStores />
              </AppLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/user/store/:id"
          element={
            <ProtectedRoute role="user">
              <AppLayout>
                <StoreDetails />
              </AppLayout>
            </ProtectedRoute>
          }
        />

        {/* ================= OWNER ================= */}
        <Route
          path="/owner/dashboard"
          element={
            <ProtectedRoute role="store_owner">
              <AppLayout>
                <OwnerDashboard />
              </AppLayout>
            </ProtectedRoute>
          }
        />
        <Route
  path="/change-password"
  element={
    <ProtectedRoute>
      <AppLayout>
        <ChangePassword />
      </AppLayout>
    </ProtectedRoute>
  }
/>

      </Routes>

    </BrowserRouter>
  );
};

export default AppRoutes;