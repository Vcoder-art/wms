import { Http, http } from "../http";
import toast from "react-hot-toast";
import { saveFileName } from "../utils/utils";

export class Karvy {
  jsonDataForUpload = [];
  static invalidMessage = "Invalid Karvy File!";
  static match = "W0"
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

  uploadDumpAll() {
    const json = this.jsonDataForUpload;
    const request = http.post(Http.apis.uploadAUMKarvy);
    request.setBody(json);
    // Http.loader(true);
    request.call({
      next: (res) => {
        saveFileName(this.fileName);
        Http.loader(false);
        toast.success("Successfully Uploaded.");
      },
      error: (error) => {
        toast.error("Failed To Uploaded.");
        Http.loader(false);
      },
    });
  }
}
