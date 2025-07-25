import { read as xlsxRead, utils } from "xlsx";
import csv from "csvtojson";
import { toast } from "react-hot-toast";

export class Upload {
  #file;
  #callback;

  constructor(file, callback) {
    this.#file = file;
    this.#callback = callback;
  }

  validate() {}


  read(date = { pattern: "" }) {
    const fileNameArray = this.#file.name.split(".");

    if (fileNameArray[fileNameArray.length - 1].includes("xls")) {
      if (this.#file) {
        const reader = new FileReader();
        reader.onload = async (e) => {
          const data = e.target.result;
          const workbook = xlsxRead(data, {
            type: "array",
            dateNF: date.pattern,
          });
          const sheetName = workbook.SheetNames[0];
          const worksheet = workbook.Sheets[sheetName];
          let content = utils.sheet_to_csv(worksheet);
          // console.log(content)
          const jsonArray = await csv().fromString(content);
          // console.log(jsonArray)
          this.#callback(jsonArray, this.#file.name);
        };
        reader.readAsArrayBuffer(this.#file);
      }
    } else {
      toast.error("Invalid file type.");
    }
  }
}
