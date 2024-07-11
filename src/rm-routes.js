import { Routes, Route,Navigate } from "react-router-dom";
import Sip_Stp_Swp from "./pages/sip_stp_swp";
import Tax_Saving_Investment from "./pages/tax-saving-investment";
import Dividend from "./pages/dividend";
import Dashboard from "./pages/dashboard";
import Transaction from "./pages/transaction";
import Portfolio from "./pages/portfolio";
import Folio_Details from "./pages/folio-details";
import Portfolio_Detail_Report from "./pages/portfolio-detail-report";
import RMClients from "./pages/rm-clients"

const RMRoutes = () => {
  return (
    <Routes>
      <Route
        element={<Portfolio_Detail_Report />}
        path="/portfolio-detail-report"
      />

      <Route element={<Dashboard />} path="/" />
      <Route element={<Sip_Stp_Swp />} path="/sipstpswp" />
      <Route
        element={<Tax_Saving_Investment />}
        path="/tax-saving-investments"
      />
      <Route element={<Dividend />} path="/dividend" />
      <Route element={<Transaction />} path="/transaction" />
      <Route element={<Portfolio />} path="/portfolio" />
      <Route element={<Folio_Details />} path="/folio-details" />
      <Route element={<RMClients />} path="/rm-client-list" />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
};

export default RMRoutes;
