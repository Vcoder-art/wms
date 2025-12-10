import { Http, http } from "../../http";
import toast from "react-hot-toast";
import { Validators } from "./validator";
import {FolioTransKarvyMapping} from "./folio-trans-karvy-mapping"

export class FolioCamsMapping extends Validators {
  name = "";
  pan = "";
  static apis = {};

  constructor(applicantName, pan) {
    super(applicantName, pan);
    this.name = applicantName;
    this.pan = pan;
  }

  static getNewFolioList(callBack) {
    const request = http.get(Http.apis.folioTransCamsList);
    request.call({
      next: (res) => {
        callBack(FolioTransKarvyMapping.removeDuplicatesFolio(res.data.data.newFolios));
      },
      error: () => {
        toast.error("Failed To Fetch Cams List!");
      },
    });
  }

  static newClientApi(id, callBack) {
    const request = http.post(Http.apis.uploadFolioTransCams);
    request.setBody({ _id: id });
    Http.loader(true);
    request.call({
      next: (res) => {
        FolioCamsMapping.getNewFolioList(callBack);
        Http.loader(false);
        toast.success("uploaded successfully!");
      },
      error: () => {
        Http.loader(false);
        toast.error("Failed To Upload New Folios!");
      },
    });
  }

  fetchClient(callback) {
    const request = http.post(Http.apis.showClients);
    request.setBody({ name: this.name, pan: this.pan });
    Http.loader(true);

    request.call({
      next: (res) => {
        Http.loader(false);
        toast.success("fetch successfully!");
        callback(this.transform(res.data.finalData));
      },
      error: () => {
        Http.loader(false);
        toast.error("Failed To Fetch!");
      },
    });
  }

  transform(data) {
    data.forEach((el) => {
      el.ADDRESS = `${el.ADDRESS1}/${el.ADDRESS2}/${el.ADDRESS3}`;
    });
    return data;
  }

  static merge(body, callBack) {
    const request = http.post(Http.apis.folioTransMergeClient);
    request.setBody(body);
    Http.loader(true);
    request.call({
      next: (response) => {
        toast.success("Merged Successfully!");
        callBack();
        Http.loader(false);
      },
      error: (error) => {
        toast.success("Failed To Merged!");
        console.log(error);
        Http.loader(false);
      },
    });
  }
}
