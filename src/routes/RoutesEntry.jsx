import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { ProtectedRoute, UnprotectedRoute } from "../revise-auth/routeGuards";

import LoginPage from "../pages/login";
import RoleBasedRoutes from "./RoleBasedRoute";
import AuthLayout from "../layouts/AuthLayouts";
import AppLayout from "../layouts/AppLayouts";
// import Forbidden from "./pages/Forbidden";


export default function AppRoutes() {
  return (
    <Routes>
      <Route
        path="/login"
        element={
          <UnprotectedRoute>
            <AuthLayout>
              <LoginPage />
            </AuthLayout>
          </UnprotectedRoute>
        }
      />

      {/* PROTECTED ROLE ROUTES */}
      <Route
        path="/*"
        element={
          <ProtectedRoute>
            <AppLayout>
              <RoleBasedRoutes />
            </AppLayout>
          </ProtectedRoute>
        }
      />

      {/* CATCH ALL */}
      <Route path="*" element={<Navigate to="/not-found-page" />} />
    </Routes>
  );
}
