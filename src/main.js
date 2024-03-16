import Header from "./navbar/header";
import Sidebar from "./navbar/sidebar";
import Footer from "./navbar/footer";
import ApplicationRoutes from "./Routes";
import { Toaster } from "react-hot-toast";
import { useLocation } from "react-router-dom";
import Loader from "./loader/loader";

const Main = ({loader}) => {
  const { pathname } = useLocation();
  return (
    <>
      <Loader loader={loader} />
      <Toaster />
      {pathname !== "/login" && (
        <>
          {/* <Header />
          <Sidebar /> */}
        </>
      )}

      <ApplicationRoutes />
      {/* {pathname !== "/login" && <Footer />} */}
    </>
  );
};

export default Main;
