import { Validators } from "./validator";
import { Http,http } from "../http";
import toast from "react-hot-toast";

export class TransCams extends Validators {
  jsonDataForUpload = [];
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
    const request = http.post(Http.apis.uploadDump);
    request.setBody({ table: "transcams", uploaddata: json });
    Http.loader(true);
    request.call({
      next: (res) => {
        console.log(res);
        this.uploadTransCams();
        toast("Successfully Uploaded.");
      },
      error: (error) => {
        toast.error("Failed To Uploaded.");
        Http.loader(false);
      },
    });
  }

  uploadTransCams() {
    const request = http.post(Http.apis.uploadTransCams);
    request.call({
      next: (res) => Http.loader(false),
      error: () => Http.loader(false),
    });
  }
}
