import { read as xlsxRead, utils } from "xlsx";
import csv from "csvtojson";

export class UploadKARVY {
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
            "ACCORD_STATUS",
            "ACCORD_SHORTNAME",
            "ACCORD_AMFINAME",
            "ACCORD_AMCCODE",
            "ACCORD_SCHEMECODE",
            "ACCORD_AMFICODE",
            "ACCORD_ISIN",
            "PRCODE",
            "FUND",
            "ACNO",
            "FUNDDESC",
            "INVNAME",
            "JTNAME1",
            "JTNAME2",
            "ADD1",
            "ADD2",
            "ADD3",
            "CITY",
            "PIN",
            "STATE",
            "COUNTRY",
            "TPIN",
            "DOB",
            "FNAME",
            "MNAME",
            "RPHONE",
            "PH_RES1",
            "PH_RES2",
            "OPHONE",
            "PH_OFF1",
            "PH_OFF2",
            "FAX",
            "FAX_OFF",
            "STATUS",
            "OCCPN",
            "EMAIL",
            "BNKACNO",
            "BNAME",
            "BNKACTYPE",
            "BRANCH",
            "BADD1",
            "BADD2",
            "BADD3",
            "BCITY",
            "BPHONE",
            "BSTATE",
            "BCOUNTRY",
            "INV_ID",
            "BROKCODE",
            "CRDATE",
            "CRTIME",
            "PANGNO",
            "MOBILE",
            "DIVOPT",
            "OCCP_DESC",
            "MODEOFHOLD",
            "MAPIN",
            "PAN2",
            "PAN3",
            "IMCATEGORY",
            "GUARDIANN0",
            "NOMINEE",
            "CLIENTID",
            "STATUSDESC",
            "IFSC",
            "NOMINEE2",
            "NOMINEE3",
            "KYC1FLAG",
            "KYC2FLAG",
            "KYC3FLAG",
            "GUARDPANNO",
            "LASTUPDAT0",
            "LASTUPDAT1",
            "LASTUPDAT",
            "NOMINEEREL",
            "NOMINEE2R2",
            "NOMINEE3R3",
            "ADRH1INFO",
            "ADRH2INFO",
            "ADRH3NFO",
            "ADRGINFO",
            "USER_ID",
            "ENTRY_DATE",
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
