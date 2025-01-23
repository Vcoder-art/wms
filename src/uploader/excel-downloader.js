import { utils, writeFile } from "xlsx";
import { Http } from "../http";

export class ExcelDownloader {
  static ExportToExcel = async (data, name = "data") => {
    Http.loader(true);
    await new Promise((res, rej) => setTimeout(res, 100));
    const workSheet = utils.json_to_sheet(data);
    const workbook = utils.book_new();
    utils.book_append_sheet(workbook, workSheet, "Sheet1");
    writeFile(workbook, `${name}.xlsx`);
    Http.loader(false);
  };

  static ExportToCSV = (data, fileName = "data") => {
    const worksheet = utils.json_to_sheet(data);
    const workbook = utils.book_new();
    utils.book_append_sheet(workbook, worksheet, "Sheet1");
    writeFile(workbook, `${fileName}.csv`, {});
  };
}
