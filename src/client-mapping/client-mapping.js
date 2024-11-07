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

  fetch(callBack,setList) {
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
        callBack(ClientMapping.removeDuplicatesFolio(response.data.finalData));
        Http.loader(false);
      },
      error: (error) => {
        Http.loader(false);
        toast.error("data not found.")
        setList([])
      },
    });
  }

  transform(data) {
    return data.map((el) => {
      el.ADDRESS = `${el.ADDRESS1}/${el.ADDRESS2}/${el.ADDRESS3}`;
      // el.checkbox = (
      //   <input
      //     type="Checkbox"
      //     value={JSON.stringify(el)}
      //     onChange={(e) => checkItem(JSON.parse(e.target.value))}
      //   />
      // );
      // el.PAN = el.PAN ? el.PAN : "-";
      return el;
    });
  }

  static updateMerge(body, getRecords) {
    const request = http.post(Http.apis.mergeClient);
    request.setBody(body);
    Http.loader(true);
    request.call({
      next: (response) => {
        toast.success("Merged Successfully!");
        getRecords();
        Http.loader(false);
      },
      error: (error) => {
        toast.success("Failed To Merged!");
        console.log(error);
        Http.loader(false);
      },
    });
  }

  static removeDuplicatesFolio(data) {
    const alreadyVisited = new Map();

    const finalArray = data.filter((el) => {
      if (
        alreadyVisited.has(`${el.NAME}/${el.PAN}/${el.ADDRESS1}`)
      ) {
        let value = alreadyVisited.get(`${el.NAME}/${el.PAN}/${el.ADDRESS1}`);
        value.push(el._id);
        return false;
      }
      alreadyVisited.set(
        `${el.NAME}/${el.PAN}/${el.ADDRESS1}`,
        [el._id]
      );
      return true;
    });
    return { finalArray, compactIds: alreadyVisited };
  }
}
