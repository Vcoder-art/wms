import { Validators } from "./validator";
import { Http } from "../http";
import toast from "react-hot-toast";

export class TransCams extends Validators {
  jsonDataForUpload = [];
  http = new Http();
  static invalidMessage = "Invalid Trans Cams File!";

  constructor(json) {
    super(json[0], {
      FOLIO_NO: false,
      PRODCODE: false,
      SCHEME: false,
      PAN: false,
      TRXNNO: false,
    });
    this.jsonDataForUpload = json;
  }

  uploadDumpAll(json = this.jsonDataForUpload) {
    const request = this.http.post(Http.apis.uploadDump);
    request.setBody({ table: "transcams", uploaddata: json });
    request.call({
      next: (res) => {
        console.log(res);
        this.uploadTrasnCams();
        toast("Successfully Uploaded.");
      },
      error: (error) => {
        toast.error("Failed To Uploaded.");
      },
    });
  }

  uploadTrasnCams() {
    const request = this.http.post(Http.apis.uploadTransCams);
    request.call({
      next: (res) => {},
    });
  }
}
