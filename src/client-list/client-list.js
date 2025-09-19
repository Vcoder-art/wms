import toast from "react-hot-toast";
import { Http, http } from "../http";
import { ExcelDownloader } from "../uploader/excel-downloader";

export const excelColumnsOrder = [
  "folioname",
  "mappedname",
  "pan",
  "add1",
  "add2",
  "add3",
  "city",
  "pincode",
  "email",
  "mobile",
  "gpan",
  "rm",
  "rmid",
  "familyhead",
  "active",
  "admin",
  "aum",
  "createdate",
];

export class ClientListCtrl {
  static showList = [
    { label: "Folioname", value: "folioname" },
    { label: "Pan", value: "pan" },
    { label: "Address", value: "add1" },
    { label: "GPAN", value: "gpan" },
    { label: "USER_ID", value: "userid" },
    { label: "RM", value: "rm" },
    { label: "FamilyHead", value: "familyHead" },
    { label: "Create Date", value: "createdate" },
    { label: "Mobile", value: "mobile" },
    { label: "Email", value: "email" },
    { label: "City", value: "city" },
    { label: "picode", value: "pincode" },
    { label: "AUM", value: "aum" },
    { label: "DOB", value: "dob" },
  ];

  static actions = {
    mergeDuplicate: "merge-duplicate",
    disable: "disable",
    enable: "enable",
    setRelationshipManager: "set-relationship-manager",
    setFamilyHead: "set-family-head",
  };

  static getClientList(
    page,
    setUsers,
    setTotal,
    filters,
    isAdmin,
    familyHeadUserid,
    rmId,
    sortConfig
  ) {
    filters["familyHead"] = familyHeadUserid;
    filters["rm"] = rmId;

    const request = http.post(Http.apis.clientList);
    request.setBody({
      page,
      limit: 100,
      filters,
      isAdmin,
      orderBy: sortConfig.column,
      order: sortConfig.order,
    });
    Http.loader(true);
    request.call({
      next: (response) => {
        setUsers(response.data.data.clientList);
        setTotal(response.data.data.total);
        Http.loader(false);
      },
      error: (err) => {
        setUsers([]);
        setTotal(0);
        Http.loader(false);
      },
    });
  }

  static getFamilyHeads(applicant, setFamilyHeads) {
    const request = http.post(Http.apis.searchFamilyHead);
    request.setBody({ search: applicant });
    Http.loader(true);
    request.call({
      next: (res) => {
        Http.loader(false);
        setFamilyHeads(
          res.data.data.familyData.map((el) => ({
            label: el.familyhead + "/" + el.pan,
            value: el.userid,
          }))
        );
      },
      error: (err) => {
        Http.loader(false);
        console.log(err.response.data);
      },
    });
  }

  static exportClientList(
    isAdmin,
    sortConfig = {
      column: null,
      order: null,
    },
    filters = {
      folioname: "",
      pan: "",
      address: "",
      gpan: "",
      userid: "",
      rm: "",
      familyHead: "",
      mobile: "",
      email: "",
      city: "",
      pincode: "",
      aum: "",
    }
  ) {
    const request = http.post(Http.apis.exportList);
    request.setBody({
      isAdmin,
      filters,
      orderBy: sortConfig.column,
      order: sortConfig.order,
    });
    Http.loader(true);
    request.call({
      next: (res) => {
        ExcelDownloader.ExportToExcel(
          res.data.data.userList,
          "data",
          excelColumnsOrder
        );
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
        toast.success(res.data.msg);
        resetUsers();
      },
      error: (err) => {
        Http.loader(false);
        toast.error(err.response.data.msg);
      },
    });
  }

  static enableOrDisableUser(body, resetUsers) {
    const request = http.post(Http.apis.enableORDisableUser);
    request.setBody(body);
    Http.loader(true);
    request.call({
      next: (res) => {
        toast.success(res.data.msg);
        resetUsers();
        Http.loader(false);
      },
      error: (err) => {
        toast.error("Failed to enable or disable");
        Http.loader(false);
      },
    });
  }

  static performActions(
    result,
    action,
    mergingUser,
    selectedRows,
    resetUsers,
    rm
  ) {
    if (result) {
      //perform action fro merge duplicate

      if (action == "merge-duplicate") {
        ClientListCtrl.merginClient(
          {
            seletedId: mergingUser.userid,
            mergingIds: selectedRows
              .filter((el) => el.userid != mergingUser.userid)
              .map((user) => user.userid),
          },
          resetUsers
        );
      }

      //perform enable or disable

      if (action === "enable") {
        ClientListCtrl.enableOrDisableUser(
          {
            active: true,
            userid: selectedRows.map((el) => el.userid),
          },
          resetUsers
        );
      }

      if (action === "disable") {
        ClientListCtrl.enableOrDisableUser(
          {
            active: false,
            userid: selectedRows.map((el) => el.userid),
          },
          resetUsers
        );
      }

      if (action === "set-relationship-manager") {
        ClientListCtrl.mergeRm(
          {
            clientIds: selectedRows.map((el) => el.userid),
            rmId: rm.value,
            rm: rm.label,
          },
          resetUsers
        );
      }

      if (action === ClientListCtrl.actions.setFamilyHead) {
        const body = {
          familyHead: {
            pan: mergingUser.pan,
            userId: mergingUser.userid,
            name: mergingUser.mappedname,
            rm: mergingUser.rm ? mergingUser.rm : "",
            rmid: mergingUser.rmid ? mergingUser.rmid : "",
          },
          userids: selectedRows
            .filter((el) => el.userid !== mergingUser.userid)
            .map((el) => el.userid),
        };
        ClientListCtrl.setFamilyHead(body, resetUsers);
      }
    }
  }

  static selectAll(e, users, setSelectAll, setSelectedRows) {
    const isChecked = e.target.checked;

    const isFullActive = users[0]?.active;

    for (let i = 1; i < users.length; i++) {
      if (isFullActive !== users[i].active) {
        toast.error("Only select one type of data.");
        return;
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
    // Http.loader(true);
    request.call({
      next: (res) => {
        callBack(ClientListCtrl.transformToLabelAndValue(res.data.data.list));
        // Http.loader(false);
      },
      error: (error) => {
        console.log(error);
        // Http.loader(false);
      },
    });
  }

  static Validations(mergingUser, action, rm, selectedRows) {
    if (ClientListCtrl.actions.mergeDuplicate === action) {
      if (!mergingUser) {
        return { status: false, message: "Please select merging user." };
      }
    }

    if (ClientListCtrl.actions.setFamilyHead === action) {
      if (!mergingUser) {
        return { status: false, message: "Please select the family head." };
      }
    }

    if (ClientListCtrl.actions.setRelationshipManager === action) {
      if (!rm) {
        return { status: false, message: "Please select rm." };
      }

      if (selectedRows.length < 1) {
        return { status: false, message: "Please select at least one user." };
      }
    }

    return { status: true };
  }

  static mergeRm(body, resetUsers) {
    const request = http.post(Http.apis.clientListRmMapping);
    request.setBody(body);
    Http.loader(true);

    request.call({
      next: (res) => {
        toast.success(res.data.msg);
        Http.loader(false);
        resetUsers();
      },
      error: (err) => {
        toast.error(err.response.data.msg);
        Http.loader(false);
      },
    });
  }

  static setFamilyHead(body, resetUsers) {
    const request = http.post(Http.apis.setFamilyHead);
    request.setBody(body);
    Http.loader(true);

    request.call({
      next: (res) => {
        toast.success(res.data.msg);
        resetUsers();
        Http.loader(false);
      },
      error: (error) => {
        toast.error(error.response.data.msg);
        Http.loader(false);
      },
    });
  }

  static transformToLabelAndValue(data) {
    return data.map((el) => {
      return { label: el.NAME, value: el.RMID };
    });
  }

  static getClientDetailsByName(id, setUserDetails) {
    const request = http.post(Http.apis.getClientDetailsByName);
    request.setBody({ userId: id });

    // Http.loader(true)
    request.call({
      next: (res) => {
        setUserDetails(res.data.data.clientDetails);
        //  Http.loader(false)
      },
      error: (error) => {
        setUserDetails({});
        //  Http.loader(false)
      },
    });
  }

  static updateUser(body, reset) {
    const request = http.post(Http.apis.updateClientlistDetail);
    request.setBody(body);

    // Http.loader(true);
    request.call({
      next: (res) => {
        // Http.loader(false);
        toast.success(res.data.msg);
        reset(body);
      },
      error: (error) => {
        // Http.loader(false);
        toast.error("Failed to update user.");
      },
    });
  }
}
