import { useEffect } from "react";
import { Auth } from "./auth";
import { Routing } from "../utils/routing";

function LoginRedirector() {
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("wms_user"));
    console.log(user)
    if (user) {
      Routing.navigate(Auth.currentPath);
    } else {
      Routing.navigate("/login");
    }
  });
  return null;
}

export default LoginRedirector;
