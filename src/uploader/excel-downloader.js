import { utils, writeFile } from "xlsx";
import { Http } from "../http";

export class ExcelDownloader {
  static ExportToExcel = async (data, name = "data", columns = []) => {
    
    Http.loader(true);
    await new Promise((res) => setTimeout(res, 100));

    // If you pass columns, they control order
    const worksheet = utils.json_to_sheet(data, {
      header: columns.length ? columns : undefined,
    });

    // Rename header row to match your order
    if (columns.length) {
      utils.sheet_add_aoa(worksheet, [columns], { origin: "A1" });
    }

    const workbook = utils.book_new();
    utils.book_append_sheet(workbook, worksheet, "Sheet1");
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
