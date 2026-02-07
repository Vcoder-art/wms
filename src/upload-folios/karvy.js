import { Validators } from "./validator";
import { Http, http } from "../http";
import { saveMasterFileNames } from "../utils/utils";
import toast from "react-hot-toast";

export class Karvy extends Validators {
  jsonDataForUpload = [];
  static invalidMessage = "Invalid Karvy File!";
  filename = "";
  static fieldsForValidation = {
    PRCODE: false,
    ACNO: false,
    PANGNO: false,  
    GUARDPANNO: false,
  };
  fieldsList = Object.keys(Karvy.fieldsForValidation);

  constructor(json, filename) {
    super(json[0], Karvy.fieldsForValidation);
    this.jsonDataForUpload = json;
    this.filename = filename;
  }

  uploadDumpAll(filesSetter) {
    const json = this.jsonDataForUpload;
    const request = http.post(Http.apis.uploadDump);
    request.setBody({ table: "foliokarvy", uploaddata: json });
    Http.loader(true);
    request.call({
      next: (res) => {
        this.uploadFolioKarvy({
          saveFile: (success) => saveMasterFileNames(this.filename, "KARVY", success),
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

  uploadFolioKarvy({ saveFile, fetchFiles }) {
    const request = http.post(Http.apis.uploadFolioKarvy);
    request.call({
      next: (res) => {
        saveFile(true);
        fetchFiles();
        this.newFolioKarvyList();
      },
      error: () => {
        Http.loader(false);
        saveFile(false);
        fetchFiles();
        toast.error("Failed To Upload.");
      },
    });
  }

  newFolioKarvyList() {
    const request = http.get(Http.apis.newFolioKarvyList);
    request.call({
      next: (res) => {
        Http.loader(false);
        if (res.data.data.newFolios.length > 0) {
          window.open(
            "http://wmsfrontendnew.s3-website-ap-southeast-1.amazonaws.com/foliokarvymapping",
            "_blank",
          );
        } else {
          toast.success("Successfully Uploaded.");
        }
      },
      error: () => {
        Http.loader(false);
        toast.error("Failed To Upload.");
      },
    });
  }
}
