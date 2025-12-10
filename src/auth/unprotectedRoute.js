import { Navigate } from "react-router-dom";

export default function UnProtectedRoute({ children }) {
  const user = JSON.parse(localStorage.getItem("wms_user"));
  if (user) return <Navigate to="/" replace />;
  return children;
}
