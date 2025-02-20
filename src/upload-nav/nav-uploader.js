import { read as xlsxRead, utils } from "xlsx";
import csv from "csvtojson";

export class UploadNAV {
  #file;
  #callback;
  #type;

  static TYPES = {
    KARVY: "KARVY",
    CAMS: "CAMS",
  };

  constructor(file, callback, type) {
    this.#file = file;
    this.#callback = callback;
    this.#type = type;
  }

  read() {
    if (this.#file) {
      const reader = new FileReader();

      reader.onload = async (e) => {
        const data = e.target.result;
        const workbook = xlsxRead(data, {
          type: "array",
          dateNF: "DD/MM/YYYY",
        });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        let headerValues = null;

        if (this.#type === UploadNAV.TYPES.KARVY) {
          headerValues = [
            "fund",
            "scheme_small",
            "scheme",
            "productcode",
            "navdate",
            "navrs",
            "saleprice",
            "repurprice",
            "reportdate",
            "reporttime",
            "isin",
          ];
        } else if (this.#type === UploadNAV.TYPES.CAMS) {
          headerValues = [
            "productcode",
            "scheme",
            "navdate",
            "navrs",
            "repurprice",
            "saleprice",
            "scheme_type",
            "isin",
          ];
        } else {
          return this.#callback(null, this.#file.name);
        }

        utils.sheet_add_aoa(worksheet, [headerValues]);

        let content = utils.sheet_to_csv(worksheet);

        const jsonArray = await csv().fromString(content);
        this.#callback(jsonArray, this.#file.name);
      };
      reader.readAsArrayBuffer(this.#file);
    }
  }
}
