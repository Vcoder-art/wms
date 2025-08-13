import Header from "./navbar/header";
import Footer from "./navbar/footer";
import { Toaster } from "react-hot-toast";
import { useLocation } from "react-router-dom";
import Loader from "./loader/loader";
import { Auth, AuthSetter } from "./auth";
import { useEffect, useState } from "react";
import "./assets/css/animation.css"
import { CSSTransition, TransitionGroup } from "react-transition-group"


const Main = ({ loader }) => {
  const location = useLocation()
  const { pathname } = useLocation();
  const [reloader, setReloader] = useState("")
  Auth.currentPath = pathname;
  const SidebarComponent = Auth.Sidebar;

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
          {SidebarComponent && <SidebarComponent />}
        </>
      )}

      <TransitionGroup>
        <CSSTransition key={location.key} classNames="fade" timeout={400}>
          {Auth.routes}
        </CSSTransition>
      </TransitionGroup>

      {pathname !== "/login" && <Footer />}

    </>
  );
};

export default Main;
