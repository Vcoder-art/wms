import { Http, http } from "../http";
import toast from "react-hot-toast";
import { saveFileName } from "../utils/utils";

export class Cams {
  jsonDataForUpload = [];
  static invalidMessage = "Invalid Cams File!";
  static match = "R22";
  fileName = "";

  constructor(json, fileName) {
    this.jsonDataForUpload = json;
    this.fileName = fileName;
  }

  static isSubStringExist(fileName) {
    const isExist = fileName.includes(Cams.match);
    if (!isExist) {
      return false;
    }
    return true;
  }

  uploadDumpAll() {
    const json = this.jsonDataForUpload;
    const request = http.post(Http.apis.uploadAUMCams);
    request.setBody(json);
    // Http.loader(true);
    request.call({
      next: (res) => {
        saveFileName(this.fileName);
        Http.loader(false);
        toast.success("Successfully Uploaded.");
      },
      error: (error) => {
        Http.loader(false);
        toast.error("Failed To Uploaded.");
      },
    });
  }

  static deleteAum() {
    const request = http.get(Http.apis.deleteAum);
    Http.loader(true);
    request.call({
      next: (res) => {
        Http.loader(false);
        toast.success("Old file deleted.");
      },
      error: (error) => {
        Http.loader(false);
        toast.error("Failed To delete.");
      },
    });
  }
}
