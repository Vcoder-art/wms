import { Http, http } from "../http";
import toast from "react-hot-toast";
import { saveUploadNavFileNames } from "../utils/utils";

export class NAV {
  static dumpAll(data, filename, filesSetter) {
    const request = http.post(Http.apis.uploadNav);
    request.setBody({ uploaddata: data });
    Http.loader(true);
    request.call({
      next: (res) => {
        saveUploadNavFileNames(filename, "KARVY");
        filesSetter();
        Http.loader(false);
        toast.success("Upload nav successfully.");
      },
      error: () => {
        Http.loader(false);
        toast.success("Failed to upload nav.");
      },
    });
  }
}
