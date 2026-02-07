// src/auth/RouteGuards.jsx
import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "./AuthContent";

export function ProtectedRoute({ children }) {
  const { ready, isAuthenticated } = useAuth();
  if (!ready) return null;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return children;
}

export function UnprotectedRoute({ children }) {
  const { ready, isAuthenticated } = useAuth();
  if (!ready) return null;
  if (isAuthenticated) return <Navigate to="/" replace />;
  return children;
}

