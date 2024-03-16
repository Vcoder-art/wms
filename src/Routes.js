import { Routes, Route} from "react-router-dom";
import Sip_Stp_Swp from "./pages/sip_stp_swp";
import Client_Mapping from "./pages/client-mapping";
import Tax_Saving_Investment from "./pages/tax-saving-investment";
import Dividend from "./pages/dividend";
import Dashboard from "./pages/dashboard";
import Upload_Master_Files from "./pages/upload-master-files";
import Login from "./pages/login";
import NotFound from "./pages/not-found";
import Foliocamsmapping from "./pages/foliocamsmapping";
import Foliokarvymapping from "./pages/foliokarvymapping";
import Upload_Master_Files_Trans from "./pages/upload-master-trans";
import Transaction from "./pages/transaction";
import Portfolio from "./pages/portfolio";
import Folio_Details from "./pages/folio-details";

const ApplicationRoutes = () => {
  return (
    <Routes>
      <Route element={<Dashboard />} path="/" />
      <Route element={<Upload_Master_Files />} path="/upload-master-files" />
      <Route element={<Foliocamsmapping />} path="/foliocamsmapping" />
      <Route element={<Foliokarvymapping />} path="/foliokarvymapping" />
      <Route element={<Sip_Stp_Swp />} path="/sipstpswp" />
      <Route element={<Client_Mapping />} path="/clientmapping" />
      <Route
        element={<Tax_Saving_Investment />}
        path="/tax-saving-investments"
      />
      <Route element={<Dividend />} path="/dividend" />
      <Route element={<Transaction />} path="/transaction" />
      <Route element={<Portfolio />} path="/portfolio" />
      <Route element={<Folio_Details />} path="/folio-details" />
      <Route path="/login" element={<Login />} />
      <Route
        path="/upload-master-files-trans"
        element={<Upload_Master_Files_Trans />}
      />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default ApplicationRoutes;