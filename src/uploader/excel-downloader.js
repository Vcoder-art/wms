import {utils,write,writeFile} from "xlsx"

export class ExcelDownloader { 

  static ExportToExcel = (data, name="data") => {
    const workSheet = utils.json_to_sheet(data);
    const workbook = utils.book_new();
    utils.book_append_sheet(workbook, workSheet, "Sheet1");
    writeFile(workbook,`${name}.xlsx`)
  } 

}