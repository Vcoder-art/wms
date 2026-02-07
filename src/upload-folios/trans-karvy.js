// transaction karvy csv upload hogi
// master karvy excel
 

import { Validators } from "./validator";
import { Http, http } from "../http";
import toast from "react-hot-toast";
import { saveTransMasterFileNames } from "../utils/utils";

export class TransKarvy extends Validators {
  jsonDataForUpload = [];
  static invalidMessage = "Invalid Trans Karvy File!";
  filename = "";

  static fieldsForValidation = {
    "Folio Number": false,
    "Product Code": false,
    "Fund Description": false,
    PAN1: false,
    "Transaction Number": false,
  };

  fieldsList = Object.keys(TransKarvy.fieldsForValidation);

  constructor(json, filename) {
    super(json[0], TransKarvy.fieldsForValidation);
    this.jsonDataForUpload = json;
    this.filename = filename;
  }

  uploadDumpAll(filesSetter) {
    const json = this.jsonDataForUpload;
    const request = http.post(Http.apis.uploadDump);
    request.setBody({ table: "transkarvy", uploaddata: json });
    Http.loader(true);
    request.call({
      next: (res) => {
        this.uploadTransKarvy({
          saveFile: (success) =>
            saveTransMasterFileNames(this.filename, "TRANS_KARVY", success),
          fetchFiles: filesSetter,
        });
        Http.loader(false)
      },
      error: (error) => {
        Http.loader(false);
        if (error.code === "ERR_NETWORK") return toast.error(error.message);
        toast.error("Failed To Upload.");
      },
    });
  }

  uploadTransKarvy({ saveFile, fetchFiles }) {
    const request = http.post(Http.apis.uploadTransKarvy);
    request.call({
      next: (res) => {
        saveFile(true);
        fetchFiles();
        this.folioTransKarvyList();
      },
      error: () => {
        saveFile(false);
        fetchFiles();
        Http.loader(false);
        toast.error("Failed To Upload.");
      },
    });
  }

  folioTransKarvyList() {
    const request = http.get(Http.apis.folioTransKarvyList);
    request.call({
      next: (res) => {
        Http.loader(false);
        if (res.data.data.newFolios.length > 0) {
          // window.open("http://localhost:3000/foliotranskarvymapping", "_blank");
          window.open(
            "http://wmsfrontendnew.s3-website-ap-southeast-1.amazonaws.com/foliotranskarvymapping",
            "_blank",
          );
        } else {
          toast.success("Successfully Uploaded.");
        }
      },
      error: (error) => {
        Http.loader(false);
        toast.error("Failed To Upload.");
      },
    });
  }
}
