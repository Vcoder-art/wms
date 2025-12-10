import { Validators } from "./validator";
import { Http, http } from "../http";
import { saveMasterFileNames } from "../utils/utils";
import toast from "react-hot-toast";

export class Cams extends Validators {
  jsonDataForUpload = [];
  filename = "";
  static invalidMessage = "Invalid Cams File!";
  static fieldsForValidation = {
    FOLIOCHK: false,
    PRODUCT: false,
    GUARD_PAN: false,
    PAN_NO: false,
  };
  fieldsList = Object.keys(Cams.fieldsForValidation);

  constructor(json, filename) {
    super(json[0], Cams.fieldsForValidation);

    this.filename = filename;
    this.jsonDataForUpload = json;
  }

  uploadDumpAll(filesSetter) {
    const json = this.jsonDataForUpload;
    const request = http.post(Http.apis.uploadDump);
    request.setBody({ table: "foliocams", uploaddata: json });
    Http.loader(true);
    request.call({
      next: (res) => {
        this.uploadFolioCams({
          saveFile: (success) => saveMasterFileNames(this.filename, "CAMS",success),
          fetchFiles: filesSetter
        });
      },
      error: (error) => {
        console.log(error);
        Http.loader(false);
        if (error.code === "ERR_NETWORK") return toast.error(error.message);
        toast.error("Failed to upload.");
      },
    });
  }

  // uploadDumpInBatches(
  //   startIndex,
  //   limit,
  //   length = this.jsonDataForUpload.length
  // ) {
  //   if (length > limit) {
  //     const slicedData = this.jsonDataForUpload.slice(
  //       startIndex,
  //       startIndex + limit
  //     );
  //     // console.log(slicedData)
  //     this.uploadDumpAll(slicedData);
  //     length = length - slicedData.length;
  //     this.uploadDumpInBatches(startIndex + limit, limit, length);
  //   } else {
  //     const slicedData = this.jsonDataForUpload.slice(
  //       startIndex,
  //       startIndex + length
  //     );
  //     // console.log(slicedData)
  //     this.uploadDumpAll(slicedData);
  //     return this.uploadFolioCams();
  //   }
  // }

  uploadFolioCams({saveFile,fetchFiles}) {
    const request = http.post(Http.apis.uploadFolioCams);
    request.call({
      next: (res) => {
        saveFile(true);
        fetchFiles();
        this.newFolioCamsList();
      },
      error: () => {
        Http.loader(false);
        saveFile(false);
        fetchFiles();
        toast.error("Failed To Upload.");
      },
    });
  }

  newFolioCamsList() {
    const request = http.get(Http.apis.newFolioCamsList);
    request.call({
      next: (res) => {
        Http.loader(false);
        if (res.data.data.newFolios.length > 0) {
          window.open(
            "http://wmsfrontendnew.s3-website-ap-southeast-1.amazonaws.com/foliocamsmapping",
            "_blank"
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
