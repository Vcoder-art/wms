import { Validators } from "./validator";
import { Http, http } from "../http";
import toast from "react-hot-toast";
import { saveTransMasterFileNames } from "../utils/utils";

export class TransKarvy extends Validators {
  jsonDataForUpload = [];
  static invalidMessage = "Invalid Trans Karvy File!";
  filename = "";

  constructor(json, filename) {
    super(json[0], {
      TD_ACNO: false,
      FMCODE: false,
      FUNDDESC: false,
      PAN1: false,
      TD_TRNO: false,
    });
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
        saveTransMasterFileNames(this.filename, "TRANS_KARVY");
        filesSetter();
        this.uploadTransKarvy();
      },
      error: (error) => {
        Http.loader(false);
        toast.error("Failed To Upload.");
      },
    });
  }

  uploadTransKarvy() {
    const request = http.post(Http.apis.uploadTransKarvy);
    request.call({
      next: (res) => this.folioTransKarvyList(),
      error: () => {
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
        if (res.data.newfolios.length > 0) {
          window.open(
            "http://wmsfrontendnew.s3-website-ap-southeast-1.amazonaws.com/foliotranskarvymapping",
            "_blank"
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
