import React from "react";
import { BrowserRouter, Routes, Route,useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "../src/assets/css/style.css";
import "../src/assets/css/responsive.css";
import Wrap from "./navbar/wrap";
import Dashboard from "./pages/dashboard";
import Upload_Master_Files from "./pages/upload-master-files";
import Login from "./pages/login";
import NotFound from "./pages/not-found";
import Foliocamsmapping from "./pages/foliocamsmapping";
import Foliokarvymapping from "./pages/foliokarvymapping";
import Upload_Master_Files_Trans from "./pages/upload-master-trans";
import { Toaster } from "react-hot-toast";
import Sip_Stp_Swp from "./pages/sip_stp_swp";
import Client_Mapping from "./pages/client-mapping";
import Tax_Saving_Investment from "./pages/tax-saving-investment";
import Dividend from "./pages/dividend";
import Loader from "./loader/loader";
import { useLoader } from "./hooks/Loader";
import { Http } from "./http";
import { Routing } from "./utils/routing";

import Transaction from "./pages/transaction";
import Portfolio from "./pages/portfolio";
import Folio_Details from "./pages/folio-details";
const App = () => {
  const loader = useLoader();
  const navigate = useNavigate()

  Http.loader = loader.setLoader;
  Routing.navigate = navigate;

  return (
    <div>
        <Loader loader={loader.loader} />
        <Toaster />
        <Routes>
          <Route  element={<Wrap Component={Dashboard} />} path="/"/>
          <Route  element={<Wrap Component={Upload_Master_Files} />} path="/upload-master-files"/>
          <Route  element={<Wrap Component={Foliocamsmapping} />} path="/foliocamsmapping"/>
          <Route  element={<Wrap Component={Foliokarvymapping} />} path="/foliokarvymapping"/>
          <Route  element={<Wrap Component={Sip_Stp_Swp} />} path="/sipstpswp"/>
          <Route  element={<Wrap Component={Client_Mapping} />} path="/clientmapping"/>
          <Route  element={<Wrap Component={Tax_Saving_Investment} />} path="/tax-saving-investments"/>
          <Route  element={<Wrap Component={Dividend} />} path="/dividend"/>
          <Route  element={<Wrap Component={Transaction} />} path="/transaction"/>
          <Route  element={<Wrap Component={Portfolio} />} path="/portfolio"/>
          <Route  element={<Wrap Component={Folio_Details} />} path="/folio-details"/>
          <Route path="/login" element={<Login />} />
          <Route
            path="/upload-master-files-trans"
            element={<Wrap Component={Upload_Master_Files_Trans} />}
          />
          <Route path="*" element={<Wrap Component={NotFound} />} />
        </Routes>
    </div>
  );
};

export default App;
