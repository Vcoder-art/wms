import { Http, http } from "../http";
import toast from "react-hot-toast";
import { saveUploadNavFileNames } from "../utils/utils";

export class NAV {
  static dumpKarvy(data, filename, filesSetter) {
    const request = http.post(Http.apis.uploadNavKarvy);
    request.setBody({ uploaddata: data });
    Http.loader(true);
    request.call({
      next: (res) => {
        saveUploadNavFileNames(filename, "KARVY");
        filesSetter();
        Http.loader(false);
        toast.success("Upload karvy nav successfully.");
      },
      error: () => {
        Http.loader(false);
        toast.error("Failed to upload karvy nav.");
      },
    });
  }

  static dumpCams(data, filename, filesSetter) {
    const request = http.post(Http.apis.uploadNavCams);
    request.setBody({ uploaddata: data });
    Http.loader(true);
    request.call({
      next: (res) => {
        saveUploadNavFileNames(filename, "CAMS");
        filesSetter();
        Http.loader(false);
        toast.success("Upload cams nav successfully.");
      },
      error: () => {
        Http.loader(false);
        toast.error("Failed to upload  cams nav.");
      },
    });
  }
}
