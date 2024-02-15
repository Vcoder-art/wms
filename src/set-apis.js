import { Http } from "./http";

function setApis() {
  Http.baseUrl = "https://wms.bfccapital.com/api1/api";
  Http.setApis({
    uploadDump: "/upload/upload-dump",
    uploadFolioCams: "/upload/upload-folio-cams",
    uploadFolioKarvy: "/upload/upload-folio-karvy",
    uploadTransCams: "/upload/upload-trans-cams",
  });
}

setApis();
