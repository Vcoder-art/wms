import Header from "./navbar/header";

import Footer from "./navbar/footer";
import { Toaster } from "react-hot-toast";
import { useLocation } from "react-router-dom";
import Loader from "./loader/loader";
import { Auth, AuthSetter } from "./auth";
import { useEffect, useState } from "react";


const Main = ({ loader }) => {
  const { pathname } = useLocation();
  const [reloader, setReloader] = useState("")
  Auth.currentPath = pathname;
    
  useEffect(() => {
    AuthSetter.refreshUser(setReloader);
  }, []);

  return (
    <>
      <Loader loader={loader} />
      <Toaster />
      {pathname !== "/login" && (
        <>
          <Header />
          {Auth.Sidebar}
        </>
      )}

      {Auth.routes}
      {pathname !== "/login" && <Footer />}
    </>
  );
};

export default Main;
