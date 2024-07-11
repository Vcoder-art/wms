import { utils, writeFile } from "xlsx";

export class ExcelDownloader {
  static ExportToExcel = (data, name = "data") => {
    const workSheet = utils.json_to_sheet(data);
    const workbook = utils.book_new();
    utils.book_append_sheet(workbook, workSheet, "Sheet1");
    writeFile(workbook, `${name}.xlsx`);
  };

  static ExportToCSV = ( data, fileName = "data" ) => {
    const worksheet = utils.json_to_sheet(data);
    const workbook = utils.book_new();
    utils.book_append_sheet(workbook, worksheet, "Sheet1");
    writeFile(workbook, `${fileName}.csv`);
  };
}
