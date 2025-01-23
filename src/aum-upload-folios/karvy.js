import { Http, http } from "../http";
import toast from "react-hot-toast";
import { saveAumFileNames } from "../utils/utils";

export class Karvy {
  jsonDataForUpload = [];
  static invalidMessage = "Invalid Karvy File!";
  static match = "W0";
  fileName = "";

  constructor(json, fileName) {
    this.jsonDataForUpload = json;
    this.fileName = fileName;
  }

  static isSubStringExist(fileName) {
    const isExist = fileName.includes(Karvy.match);
    if (!isExist) {
      return false;
    }
    return true;
  }

  uploadDumpAll(filesSetter) {
    const json = this.jsonDataForUpload;
    const request = http.post(Http.apis.uploadAUMKarvy);
    request.setBody(json);
    // Http.loader(true);
    request.call({
      next: (res) => {
        saveAumFileNames(this.fileName, "KARVY");
        filesSetter();
        Http.loader(false);
        toast.success("Successfully Uploaded.");
      },
      error: (error) => {
        toast.error("Failed To Uploaded.");
        Http.loader(false);
      },
    });
  }

  static deleteKarvyAum() {
    const request = http.get(Http.apis.deleteKarvyAum);
    Http.loader(true);
    request.call({
      next: (res) => {
        Http.loader(false);
        toast.success("Karvy file deleted.");
      },
      error: (error) => {
        Http.loader(false);
        toast.error("Failed To delete.");
      },
    });
  }
}
