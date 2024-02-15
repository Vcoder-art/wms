import { Validators } from "./validator";
import { Http } from "../http";
import toast from "react-hot-toast";

export class Karvy extends Validators {
  jsonDataForUpload = [];
  http = new Http();
  static invalidMessage = "Invalid Karvy File!";

  constructor(json) {
    super(json[0], {
      PRCODE: false,
      ACNO: false,
      PANGNO: false,
      GUARDPANNO: false,
    });
    this.jsonDataForUpload = json;
  }

  uploadDumpAll(json = this.jsonDataForUpload) {
    const request = this.http.post(Http.apis.uploadDump);
    request.setBody({ table: "foliokarvy", uploaddata: json });
    request.call({
      next: (res) => {
        toast("Successfully Uploaded.");
        this.uploadFolioKarvy();
      },
      error: (error) => {
        toast.error("Failed To Uploaded.");
      },
    });
  }

  uploadFolioKarvy() {
    const request = this.http.post(Http.apis.uploadFolioKarvy);
    request.call({
      next: (res) => {},
    });
  }
}
