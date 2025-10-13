import { read as xlsxRead, utils } from "xlsx";
import csv from "csvtojson";
import { toast } from "react-hot-toast";
import {Http} from "../http"


export class UploadAUMKARVY {
  #file;
  #callback;

  constructor(file, callback) {
    this.#file = file;
    this.#callback = callback;
  }

  read() {
    const fileNameArray = this.#file.name.split(".");

    if (fileNameArray[fileNameArray.length - 1].includes("xls")) {
      if (this.#file) {
        const reader = new FileReader();

        reader.onload = async (e) => {
          const data = e.target.result;
          const workbook = xlsxRead(data, { type: "array" });
          const sheetName = workbook.SheetNames[0];
          const worksheet = workbook.Sheets[sheetName];

          utils.sheet_add_aoa(worksheet, [
            [
              "PRODUCT",
              "AMC",
              "FOLIO",
              "SCHEME",
              "SCHEME_NAM",
              "UNITS",
              "PLDG",
              "TRDATE",
              "TRDESC",
              "TAX_STATUS",
              "BROK_DLR_C",
              "SBCODE",
              "POUT",
              "INV_ID",
              "INV_NAME",
              "ADD1",
              "ADD2",
              "ADD3",
              "CITY",
              "INV_PIN",
              "RPHONE",
              "OPHONE",
              "FAX",
              "EMAIL",
              "CLOSING_AS",
              "NAV",
              "ASSET_DATE",
              "CRTIME",
              "DIVOPT",
              "PLDGBANK",
              "PAN",
              "PLN",
              "SCHEMEISIN",
              "CLIENT_ID",
              "DP_ID",
              "TODATE",
              "MOBILE",
              "RTAKARVY",
            ],
          ]);

          let content = utils.sheet_to_csv(worksheet);
          
          const jsonArray = await csv().fromString(content);

          this.#callback(jsonArray, this.#file.name);
        };
        reader.readAsArrayBuffer(this.#file);
      }
    } else {
      Http.loader(false)
      toast.error("Invalid file type.");
    }
  }
}
