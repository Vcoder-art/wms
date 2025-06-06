import toast from "react-hot-toast";
import { Http, http } from "../http";
import { ExcelDownloader } from "../uploader/excel-downloader";


export class ClientListCtrl {

  static showList = [
    { label: "Folioname", value: "folioname" },
    { label: "Pan", value: "pan" },
    { label: "Address", value: "add1" },
    { label: "GPAN", value: "gpan" },
    { label: "USER_ID", value: "userid" },
    { label: "RM", value: "rm" },
    { label: "FamilyHead", value: "familyHead" },
  ];


  static actions = {
    mergeDuplicate: "merge-duplicate",
    disable: "disable",
    enable: "enable",
    setRelationshipManager: "set-relationship-manager"
  }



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

  static enableOrDisableUser(body, resetUsers) {
    const request = http.post(Http.apis.enableORDisableUser)
    request.setBody(body);
    Http.loader(true)
    request.call({
      next: (res) => {
        toast.success(res.data.msg)
        resetUsers()
        Http.loader(false)
      },
      error: (err) => {
        toast.error("Failed to enable or disable");
        Http.loader(false)
      }
    })
  }

  static performActions(result, action, mergingUser, selectedRows, resetUsers,rm) {
    if (result) {
      //perform action fro merge duplicate

      if (action == "merge-duplicate") {
        ClientListCtrl.merginClient(
          {
            seletedId: mergingUser.userid,
            mergingIds: selectedRows.filter((el) => el.userid != mergingUser.userid),
          },
          resetUsers
        );
      }

      //perform enable or disable

      if (action === "enable") {
        ClientListCtrl.enableOrDisableUser({
          active: true, userid: selectedRows.map(el=>el.userid)
        }, resetUsers)

      }

      if (action === "disable") {
        ClientListCtrl.enableOrDisableUser({
          active: false, userid: selectedRows.map(el=>el.userid)
        }, resetUsers)
      }

      if (action === "set-relationship-manager") {
        if(!rm) {
          return toast.error("Rm is required.")
        } 

        console.log({
          selectedRows:selectedRows.map(el=>el.userid),
          rm
        })
      }

    }
  }

  static selectAll(e, users, setSelectAll, setSelectedRows) {
    const isChecked = e.target.checked;

    const isFullActive = users[0]?.active;

    for (let i = 1; i < users.length; i++) {
      if (isFullActive !== users[i].active) {
        toast.error("Only select one type of data.");
        return
      }
    }

    setSelectAll(isChecked);
    if (isChecked) {
      setSelectedRows(users.map((el) => el));
    } else {
      setSelectedRows([]);
    }
  }

  static getRmUsers(callBack) {
    const request = http.get(Http.apis.rmUsers);
    Http.loader(true);
    request.call({
      next: (res) => {
        callBack(ClientListCtrl.transformToLabelAndValue(res.data.list));
        Http.loader(false);
      },
      error: (error) => {
        console.log(error);
        Http.loader(false);
      },
    });
  }

  static transformToLabelAndValue(data) {
    return data.map((el) => {
      return { label: el.NAME, value: el.RMID };
    });
  }
}
