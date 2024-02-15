import { Validators } from "./validator";
import { Http } from "../http";
import toast from "react-hot-toast";

export class Cams extends Validators {
  jsonDataForUpload = [];
  static invalidMessage = "Invalid Cams File!"
  http = new Http();

  constructor(json) {
    super(json[0], {
      FOLIOCHK: false,
      PRODUCT: false,
      GUARD_PAN: false,
      PAN_NO: false,
    });

    this.jsonDataForUpload = json;
  }

  uploadDumpAll(json = this.jsonDataForUpload) {
    const request = this.http.post(Http.apis.uploadDump);
    request.setBody({ table: "foliocams", uploaddata: json });
    request.call({
      next: (res) => {
        // console.log(res);
        toast("Successfully Uploaded.");
        this.uploadFolioCams()
      },
      error: (error) => {
        toast.error("Failed To Uploaded.");
      },
    });
  }

  uploadDumpInBatches(
    startIndex,
    limit,
    length = this.jsonDataForUpload.length
  ) {
    if (length > limit) {
      const slicedData = this.jsonDataForUpload.slice(
        startIndex,
        startIndex + limit
      );
      // console.log(slicedData)
      this.uploadDumpAll(slicedData);
      length = length - slicedData.length;
      this.uploadDumpInBatches(startIndex + limit, limit, length);
    } else {
      const slicedData = this.jsonDataForUpload.slice(
        startIndex,
        startIndex + length
      );
      // console.log(slicedData)
      this.uploadDumpAll(slicedData);
      return this.uploadFolioCams();
    }
  }

  uploadFolioCams() {
    const request = this.http.post(Http.apis.uploadFolioCams);
    request.call({
      next: (res) => {},
    });
  }
}
