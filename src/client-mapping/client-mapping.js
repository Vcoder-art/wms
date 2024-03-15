import { Validators } from "./validators";
import { Http,http } from "../http";
import toast from "react-hot-toast";

export class ClientMapping extends Validators {
  name = "";
  pan = "";
  fromDate = "";
  toDate = "";

  constructor(name, pan, fromDate, toDate) {
    super({ name, pan, fromDate, toDate });
    this.name = name;
    this.pan = pan;
    this.fromDate = fromDate;
    this.toDate = toDate;
  }

  fetch(callBack) {
    const request = http.post(Http.apis.clientMapping);
    request.setBody({
      name: this.name,
      pan: this.pan,
      fromDate: this.fromDate,
      toDate: this.toDate,
    });
    Http.loader(true);
    request.call({
      next: (response) => {
        callBack(response);
        Http.loader(false);
      },
      error: (error) => {
        console.log(error);
        Http.loader(false);
      },
    });
  }

  transform(res, checkItem) {
    return res.data.finalData.map((el) => {
      el.ADDRESS = `${el.ADDRESS1}/${el.ADDRESS2}/${el.ADDRESS3}`;
      el.checkbox = (
        <input
          type="Checkbox"
          value={JSON.stringify(el)}
          onChange={(e) => checkItem(JSON.parse(e.target.value))}
        />
      );
      el.PAN = el.PAN ? el.PAN : "-";
      return el;
    });
  }

  static updateMerge(body) {
    const request = http.post(Http.apis.mergeClient);
    request.setBody(body);
    Http.loader(true);
    request.call({
      next: (response) => {
        toast.success("Merged Successfully!");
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
