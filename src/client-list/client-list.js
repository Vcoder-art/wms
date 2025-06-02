import toast from "react-hot-toast";
import { Http, http } from "../http";
import { ExcelDownloader } from "../uploader/excel-downloader";

export class ClientListCtrl {
  static getClientList(page, setUsers, setTotal, search, key) {
    const request = http.post(Http.apis.clientList);
    request.setBody({ page, limit: 100, search, key });
    Http.loader(true);
    request.call({
      next: (response) => {
        setUsers(response.data.data);
        setTotal(response.data.total);
        Http.loader(false);
      },
      error: (err) => {
        setUsers([]);
        setTotal(0);
        Http.loader(false);
      },
    });
  }

  static exportClientList() {
    const request = http.get(Http.apis.exportList);
    Http.loader(true);
    request.call({
      next: (res) => {
        ExcelDownloader.ExportToExcel(res.data.data);
        Http.loader(false);
      },
      error: (err) => {
        toast.error("Failed to export excel.");
        Http.loader(false);
      },
    });
  }

  static merginClient(body, resetUsers) {
    const request = http.post(Http.apis.mergeViaUserid);
    request.setBody(body);
    Http.loader(true);
    request.call({
      next: (res) => {
        Http.loader(false);
        toast.success("Merge successfully");
        resetUsers();
      },
      error: (err) => {
        Http.loader(false);
        toast.error("Failed to merge.");
      },
    });
  }
}
