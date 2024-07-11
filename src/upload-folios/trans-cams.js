import { Validators } from "./validator";
import { Http, http } from "../http";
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
        this.uploadTransCams();
      },
      error: (error) => {
        Http.loader(false);
        toast.error("Failed To Upload.");
      },
    });
  }

  uploadTransCams() {
    const request = http.post(Http.apis.uploadTransCams);
    request.call({
      next: (res) => this.folioTransCamsList(),
      error: () => {
        Http.loader(false);
        toast.error("Failed To Upload.");
      },
    });
  }

  folioTransCamsList() {
    const request = http.get(Http.apis.folioTransCamsList);
    request.call({
      next: (res) => {
        Http.loader(false);
        if (res.data.newfolios.length > 0) {
          window.open(
            "http://wmsfrontendnew.s3-website-ap-southeast-1.amazonaws.com/foliotranscamsmapping",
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
