import { Validators } from "./validator";
import { Http, http } from "../http";
import toast from "react-hot-toast";
import { saveTransMasterFileNames } from "../utils/utils";

export class TransCams extends Validators {
  jsonDataForUpload = [];
  static invalidMessage = "Invalid Trans Cams File!";
  filename = "";

  static fieldsForValidation = {
    FOLIO_NO: false,
    PRODCODE: false,
    SCHEME: false,
    PAN: false,
    TRXNNO: false,
  };

  fieldsList = Object.keys(TransCams.fieldsForValidation);

  constructor(json, filename) {
    super(json[0], TransCams.fieldsForValidation);
    this.jsonDataForUpload = json;
    this.filename = filename;
  }

  uploadDumpAll(filesSetter) {
    const json = this.jsonDataForUpload;
    const request = http.post(Http.apis.uploadDump);
    request.setBody({ table: "transcams", uploaddata: json });
    Http.loader(true);
    request.call({
      next: (res) => {
        this.uploadTransCams({
          saveFile: (success) => saveTransMasterFileNames(this.filename, "TRANS_CAMS", success),
          fetchFiles: filesSetter
        });
      },
      error: (error) => {
        Http.loader(false);
        if (error.code === "ERR_NETWORK") return toast.error(error.message);
        toast.error("Failed To Upload.");
      },
    });
  }

  uploadTransCams({saveFile,fetchFiles}) {
    const request = http.post(Http.apis.uploadTransCams);
    request.call({
      next: (res) => {
        console.log("Call pass")
        saveFile(true)
        fetchFiles()
        this.folioTransCamsList()
      },
      error: () => {
        saveFile(false)
        fetchFiles()
        Http.loader(false);
        console.log("Iam running")
        toast.error("Failed To Upload.");
      },
    });
  }

  folioTransCamsList() {
    const request = http.get(Http.apis.folioTransCamsList);
    request.call({
      next: (res) => {
        Http.loader(false);
        console.log(res.data.data.newFolios.length);
        if (res.data.newfolios.length > 0) {
          // window.open("http://localhost:3000/foliotranscamsmapping");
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
