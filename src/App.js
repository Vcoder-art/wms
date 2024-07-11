import React from "react";
import { useNavigate} from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "../src/assets/css/style.css";
import "../src/assets/css/responsive.css";
import { useLoader } from "./hooks/Loader";
import { Http } from "./http";
import { Routing } from "./utils/routing";
import Main from "./main";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "mdbreact/dist/css/mdb.css";

const App = () => {
  const loader = useLoader();
  const navigate = useNavigate();
  Http.loader = loader.setLoader;
  Routing.navigate = navigate;
  

  return   <Main loader={loader.loader}/>;
};

export default App;
