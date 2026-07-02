import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import { useAuth } from "./context/authcontext";
import ProtectedRoute from "./routes/protectedroute";

// Auth
import Login from "./pages/auth/login";
import Register from "./pages/auth/register";
import ForgotPassword from "./pages/auth/forgotpassword";
import ResetPassword from "./pages/auth/resetpassword";

// Common
import ChangePassword from "./pages/common/changepassword";

// Admin
import Dashboard from "./pages/admin/dashboard";
import Users from "./pages/admin/users";
import Stores from "./pages/admin/stores";
import AddUser from "./pages/admin/adduser";
import AddStore from "./pages/admin/addstore";

// User
import UserStores from "./pages/user/stores";

// Owner
import OwnerDashboard from "./pages/owner/dashboard";

function App() {
  const { user } = useAuth();

  return (
    <Routes>

      {/* DEFAULT ROUTE */}
      <Route
        path="/"
        element={
          user ? (
            <Navigate
              to={
                user.role === "system_admin"
                  ? "/admin"
                  : user.role === "store_owner"
                  ? "/owner"
                  : "/user"
              }
            />
          ) : (
            <Navigate to="/login" />
          )
        }
      />

      {/* AUTH */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password/:token" element={<ResetPassword />} />

      {/* COMMON */}
      <Route
        path="/change-password"
        element={
          <ProtectedRoute allowedRoles={["system_admin", "store_owner", "normal_user"]}>
            <ChangePassword />
          </ProtectedRoute>
        }
      />

      {/* ADMIN */}
      <Route path="/admin" element={<ProtectedRoute allowedRoles={["system_admin"]}><Dashboard /></ProtectedRoute>} />
      <Route path="/admin/users" element={<ProtectedRoute allowedRoles={["system_admin"]}><Users /></ProtectedRoute>} />
      <Route path="/admin/stores" element={<ProtectedRoute allowedRoles={["system_admin"]}><Stores /></ProtectedRoute>} />
      <Route path="/admin/add-user" element={<ProtectedRoute allowedRoles={["system_admin"]}><AddUser /></ProtectedRoute>} />
      <Route path="/admin/add-store" element={<ProtectedRoute allowedRoles={["system_admin"]}><AddStore /></ProtectedRoute>} />

      {/* USER */}
      <Route path="/user" element={<ProtectedRoute allowedRoles={["normal_user"]}><UserStores /></ProtectedRoute>} />

      {/* OWNER */}
      <Route path="/owner" element={<ProtectedRoute allowedRoles={["store_owner"]}><OwnerDashboard /></ProtectedRoute>} />

      {/* 404 */}
      <Route path="*" element={<Navigate to="/" replace />} />

    </Routes>
  );
}

export default App;