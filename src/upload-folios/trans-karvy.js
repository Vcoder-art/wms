import { Validators } from "./validator";
import { Http,http } from "../http";
import toast from "react-hot-toast";

export class TransKarvy extends Validators {
  jsonDataForUpload = [];
  static invalidMessage = "Invalid Trans Karvy File!";

  constructor(json) {
    super(json[0], {
      TD_ACNO: false,
      FMCODE: false,
      FUNDDESC: false,
      PAN1: false,
      TD_TRNO: false,
    });
    this.jsonDataForUpload = json;
  }

  uploadDumpAll(json = this.jsonDataForUpload) {
    const request = http.post(Http.apis.uploadDump);
    request.setBody({ table: "transkarvy", uploaddata: json });
    Http.loader(true);
    request.call({
      next: (res) => {
        // console.log(res);
        this.uploadTransKarvy();
        toast("Successfully Uploaded.");
      },
      error: (error) => {
        toast.error("Failed To Uploaded.");
        Http.loader(false);
      },
    });
  }

  uploadTransKarvy() {
    const request = http.post(Http.apis.uploadTransKarvy);
    request.call({
      next: (res) => this.folioTransKarvyList(),
      error: () => Http.loader(false),
    });
  }

  folioTransKarvyList() {
    const request = http.get(Http.apis.folioTransKarvyList);
    request.call({
      next: (res) => {
        if (res.data.newfolios.length > 0) {
          window.open(
            "http://wmsfrontendnew.s3-website-ap-southeast-1.amazonaws.com/foliotranskarvymapping",
            "_blank"
          );
        }
        Http.loader(false);
      },
      error: (error) => {
        Http.loader(false);
      },
    });
  }
}
