import AdminRoutes from "./admin-routes";
import ExecutiveRoutes from "./executive-routes";
import RmRoutes from "./rm-routes";
import { useAuth } from "../revise-auth/AuthContent";

export default function RoleBasedRoutes() {
  const { auth } = useAuth();

  switch (auth.role) {
    case "admin":
      return AdminRoutes;
    case "executive":
      return ExecutiveRoutes;
    case "rm":
      return RmRoutes;
    default:
      return <div>Role not found</div>;
  }
}
