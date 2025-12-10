import { Routes ,Route } from "react-router-dom";
import AdminRoutes from "../routes/admin-routes";
import ExecutiveRoutes from "../routes/executive-routes";
import RMRoutes from "../routes/rm-routes";
import Login from "../pages/login";
import NotFound from "../pages/not-found";
import Sidebar from "../navbar/sidebar";
import RMSidebar from "../navbar/sidebar-rm";
import ExecutiveSidebar from "../navbar/sidebar-executive";
import LoginRedirector from "./loginRedirecter";

export class Auth {

  static currentPath=""

  static get routes() {
    if (Auth.user && Auth.user.userRole === "admin") {
      return <AdminRoutes />;
    } else if (Auth.user && Auth.user.userRole === "executive") {
      return <ExecutiveRoutes />;
    } else if (Auth.user && Auth.user.userRole === "rm") {
      return <RMRoutes />;
    } else {
      return (
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<LoginRedirector/>} />
        </Routes>
      );
    }
  }

  static get Sidebar() {
    if (Auth.user && Auth.user.userRole === "admin") {
      return Sidebar;
    } else if (Auth.user && Auth.user.userRole === "executive") {
      return ExecutiveSidebar;
    } else if (Auth.user && Auth.user.userRole === "rm") {
      return RMSidebar;
    }
  }

  constructor(token, name, userRole,rmid) {
    this.token = token;
    this.name = name;
    this.userRole = userRole;
    this.rmid = rmid
  }

  static user = null;
}
