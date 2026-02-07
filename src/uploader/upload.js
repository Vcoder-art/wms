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

  read(date = { pattern: "" }) {
    if (!this.#file) return;

    const extension = this.#file.name.split(".").pop().toLowerCase();
    const reader = new FileReader();


    if (extension === "xls" || extension === "xlsx") {
      reader.onload = async (e) => {
        const data = e.target.result;
        const workbook = xlsxRead(data, {
          type: "array",
          dateNF: date.pattern,
        });

        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];

        const csvContent = utils.sheet_to_csv(worksheet);
        const jsonArray = await csv().fromString(csvContent);

        this.#callback(jsonArray, this.#file.name);
      };

      reader.readAsArrayBuffer(this.#file);
      return;
    }

    // ✅ CSV FILE
    if (extension === "csv") {
      reader.onload = async (e) => {
        const text = e.target.result;
        const jsonArray = await csv().fromString(text);
        this.#callback(jsonArray, this.#file.name);
      };

      reader.readAsText(this.#file);
      return;
    }

    toast.error("Invalid file type. Please upload CSV or Excel file.");
  }
}
