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
    Http.loader(true)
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
      next: (res) => Http.loader(false),
      error:()=> Http.loader(false)
    });
  }
}
