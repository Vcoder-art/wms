import { Validators } from "./validator";
import { Http } from "../http";
import toast from "react-hot-toast";

export class TransKarvy extends Validators {
  jsonDataForUpload = [];
  http = new Http();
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
    const request = this.http.post(Http.apis.uploadDump);
    request.setBody({ table: "transkarvy", uploaddata: json });
    request.call({
      next: (res) => {
        console.log(res);
        // this.uploadFolioKarvy();
        toast("Successfully Uploaded.");
      },
      error: (error) => {
        toast.error("Failed To Uploaded.");
      },
    });
  }

  // uploadFolioKarvy() {
  //   const request = this.http.post(Http.apis.uploadFolioKarvy);
  //   request.call({
  //     next: (res) => {},
  //   });
  // }
}
