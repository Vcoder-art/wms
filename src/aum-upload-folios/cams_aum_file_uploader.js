import { read as xlsxRead, utils } from "xlsx";
import csv from "csvtojson";

export class UploadAUMCAMS {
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
        const workbook = xlsxRead(data, { type: "array" });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];

        utils.sheet_add_aoa(worksheet, [
          [
            "BROK_DLR_C",
            "PRODUCT",
            "ASSET_DATE",
            "FOLIO",
            "INV_NAME",
            "SCHEME_NAM",
            "CLOSING_AS",
            "CITY",
            "AE_CODE",
            "TAX_STATUS",
            "UNITS",
            "NAV",
            "INV_IIN",
            "FOLIO_OLD",
            "SCHEME_FOL",
            "RTACAMS",
            "PAN",
            "AMC",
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
