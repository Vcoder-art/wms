import { Http } from "./http";

function setApis() {
  Http.baseUrl = "https://wms.bfccapital.com/api1/api";
  Http.setApis({
    uploadDump: "/upload/upload-dump",
    uploadFolioCams: "/upload/upload-folio-cams",
    uploadFolioKarvy: "/upload/upload-folio-karvy",
    uploadTransCams: "/upload/upload-trans-cams",
    uploadTransKarvy: "/upload/upload-trans-karvy",
    clientMapping: "/mapping/client-mapping",
    mergeClient: "/mapping/folio-merge-client",
    newFolioCamsList: "/upload/new-foliocams-list",
    uploadFolioCamsNew: "/upload/upload-folio-cams-new",
    showClients: "/mapping/search-client",
    newFolioKarvyList: "/upload/new-foliokarvy-list",
    uploadFolioKarvyNew: "/upload/upload-folio-karvy-new",
    getFamilySnapshot: "/portfolio/get-family-snapshot",
    getFamilyPortfolio: "/portfolio/get-family-portfolio",
    getDetailedPortfolio: "/portfolio/get-detailed-portfolio"
  });
}

setApis();
