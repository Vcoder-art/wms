import { Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "./pages/dashboard";
import User from "./pages/user";
import ProdigyProNewUser from "./pages/prodigy-pro-new-user";

const ExecutiveRoutes = () => {
  return (
    <Routes>
      <Route element={<User />} path="/user" />
      <Route element={<Dashboard />} path="/" />
      <Route element={<ProdigyProNewUser/>} path="/prodigy-pro-new-user" />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
};

export default ExecutiveRoutes;
