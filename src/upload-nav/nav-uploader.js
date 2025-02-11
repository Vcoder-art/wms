import { read as xlsxRead, utils } from "xlsx";
import csv from "csvtojson";

export class UploadNAV {
  #file;
  #callback;

  constructor(file, callback) {
    this.#file = file;
    this.#callback = callback;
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

        utils.sheet_add_aoa(worksheet, [
          [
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
          ],
        ]);

        let content = utils.sheet_to_csv(worksheet);

        const jsonArray = await csv().fromString(content);
        this.#callback(jsonArray, this.#file.name);
      };
      reader.readAsArrayBuffer(this.#file);
    }
  }
}
