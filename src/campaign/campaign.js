import { Http, http } from "../http";

export class CampaignCtrl {
  static headerNames = [
    // "Select",
    "Client Name",
    "Pan",
    "RM",
    "Familyhead",
    "Userid",
    "Add1",
    "City",
    "Pincode",
    "Mobile",
    "Email",
    "Gpan",
    "DOB",
    "Date",
    "Aum",
  ];


  static getClientList(
    page,
    setUsers,
    setTotal,
    filters,
    isAdmin,
    familyHeadUserid,
    rmId,
    limit,
    setLoading
  ) {
    filters["familyhead"] = familyHeadUserid;
    filters["rm"] = rmId;

    const request = http.post(Http.apis.schedularClientList);
    request.setBody({
      page,
      limit,
      filters,
      isAdmin,
    });
    setLoading(true);
    request.call({
      next: (response) => {
        setUsers(response.data.data.clientList);
        setTotal(response.data.data.total);
        setLoading(false);
      },
      error: (err) => {
        setUsers([]);
        setTotal(0);
        setLoading(false);
      },
    });
  }

  static getAllClientList(body,dataHandler ) {

    const request = http.post(Http.apis.schedularFilterClientList);
    request.setBody(body)

    Http.loader(true);

    request.call({
      next:(res)=>{
        Http.loader(false);
        dataHandler(res.data.data.clientList);
      },
      error:(err)=>{
        Http.loader(false);
        dataHandler([])
      }
    })

  }
}
