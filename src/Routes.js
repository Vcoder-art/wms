import { Routes, Route, Navigate } from "react-router-dom";
import Sip_Stp_Swp from "./pages/sip_stp_swp";
import Client_Mapping from "./pages/client-mapping";
import Tax_Saving_Investment from "./pages/tax-saving-investment";
import Dividend from "./pages/dividend";
import Dashboard from "./pages/dashboard";
import Upload_Master_Files from "./pages/upload-master-files";
import Foliocamsmapping from "./pages/foliocamsmapping";
import Foliokarvymapping from "./pages/foliokarvymapping";
import Upload_Master_Files_Trans from "./pages/upload-master-trans";
import Transaction from "./pages/transaction";
import Portfolio from "./pages/portfolio";
import Folio_Details from "./pages/folio-details";
import AUMUploadFiles from "./pages/aum-upload-files";
import FolioTransCamsMapping from "./pages/folio-trans-cams-mapping";
import FolioTransKarvyMapping from "./pages/folio-trans-karvy-mapping";
import Portfolio_Detail_Report from "./pages/portfolio-detail-report";
import Data_Management from "./pages/data-management";
import Aum_Listing from "./pages/aum-listing";
import Reconciliation_Listing from "./pages/reconciliation-listing";
import Transaction_Detail_Report from "./pages/transaction-details-report";
import User from "./pages/user";
import RmMapping from "./pages/rm-mapping";
import CreateRm from "./pages/rm-creator";
import RMwisereport from "./pages/rm-wise-report";
import Notification from "./pages/notification";
import UploadSIPExp from "./pages/upload-sip-exp";
import SipMining from "./pages/sip-mining";
import FolioLookup from "./pages/folio-lookup";
import UploadNav from "./pages/upload-nav";
import ClientList from "./pages/client-list";
import FolioList from "./pages/folio-list";
import SideActions from "./pages/side-actions";
import ProdigyProNewUser from "./pages/prodigy-pro-new-user";
import PortfolioReport from "./pages/new-portfolio";
import PortfolioSummary from "./pages/portfolio-summary"
import ReportGenerator from "./pages/report-generator";
import EmailTemplates from "./pages/email-templates"
import TemplateEditor from "./pages/editor-page";
import CreateCampaign from "./pages/create-campaign";

const ApplicationRoutes = () => {
  return (
    <Routes>
      <Route element={<FolioList/>} path="/folio-list" />
      <Route element={<UploadSIPExp />} path="/upload-sip-exp" />
      <Route element={<SipMining />} path="/sip-mining" />
      <Route element={<Notification />} path="/notification" />
      <Route element={<CreateRm />} path="/create-rm" />
      <Route element={<RMwisereport />} path="/rm-wise-report" />
      <Route element={<RmMapping />} path="/rm-mapping" />
      <Route element={<User />} path="/user" />

      <Route
        element={<Transaction_Detail_Report />}
        path="/transaction-detail-report"
      />
      <Route
        element={<Reconciliation_Listing />}
        path="/reconciliation-listing"
      />
      <Route element={<Aum_Listing />} path="/aum-listing" />
      <Route element={<Data_Management />} path="/data-management" />
      <Route
        element={<Portfolio_Detail_Report />}
        path="/portfolio-detail-report"
      />
      <Route
        element={<FolioTransKarvyMapping />}
        path="/foliotranskarvymapping"
      />
      <Route
        element={<FolioTransCamsMapping />}
        path="/foliotranscamsmapping"
      />
      <Route element={<AUMUploadFiles />} path="/aum-upload-files" />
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
      <Route element={<FolioLookup />} path="/folio-lookup" />
      <Route
        path="/upload-master-files-trans"
        element={<Upload_Master_Files_Trans />}
      />
      <Route element={<UploadNav />} path="/upload-nav" />
      <Route element={<ClientList />} path="/client-list" />
      <Route element={<SideActions />} path="/side-actions"/>
      <Route element={<ProdigyProNewUser/>} path="/prodigy-pro-new-user" />
      <Route element={<PortfolioReport/>} path="/portfolio-report"/>
      <Route element={<PortfolioSummary/>} path="/portfolio-summary-pdf"/>
      <Route element={<ReportGenerator/>} path="/reporter-generator" />
      <Route element={<EmailTemplates/>}  path="/email-templates"/>
      <Route element={<TemplateEditor/>} path="/edit-or-create-template/:id"/>
      <Route element={<CreateCampaign/>} path="/create-campaign"/>
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
};

export default ApplicationRoutes;
