import { Http, http } from "../http";
import { toast } from "react-hot-toast";

export class RM_Wise_Report {
  static getRmUsers(callBack) {
    const request = http.get(Http.apis.rmUsers);
    Http.loader(true);
    request.call({
      next: (res) => {
        callBack(RM_Wise_Report.transformToLabelAndValue(res.data.data.list));
        Http.loader(false);
      },
      error: (error) => {
        console.log(error);
        Http.loader(false);
      },
    });
  }

  static onSubmit(data, setTransactionData) {
    const { fromDate, toDate, apiType, rmid } = data;

    switch (apiType) {
      case "SIP":
      case "STP":
      case "SWP":
        RM_Wise_Report.getAllData(
          {
            fromDate,
            toDate,
            transType: apiType,
            rmid,
          },
          setTransactionData
        );
        break;
      case "transaction":
        RM_Wise_Report.transactionAllData(
          {
            fromDate,
            toDate,
            rmid,
          },
          setTransactionData
        );
        break;
      case "tax-saving":
        break;
      case "dividend":
        break;
    }
  }

  static getAllData = (
    { fromDate, toDate, transType, rmid },
    setTransactionData
  ) => {
    const fromIsoDate = new Date(fromDate);
    const toIsoDate = new Date(toDate);
    toIsoDate.setUTCHours(23, 0, 0, 0);

    const request = http.post(Http.apis.getAllSipStp);
    request.setBody({
      startDate: fromIsoDate.toISOString(),
      endDate: toIsoDate.toISOString(),
      trans_type: transType,
      rmid,
    });

    Http.loader(true);
    request.call({
      next: (res) => {
        setTransactionData(res.data.data.allData);
        Http.loader(false);
      },
      error: (error) => {
        toast.error("data not found!");
        setTransactionData([]);
        Http.loader(false);
      },
    });
  };

  static transactionAllData = (
    { fromDate, toDate, rmid },
    setTransactionData
  ) => {
    const fromIsoDate = new Date(fromDate);
    const toIsoDate = new Date(toDate);
    toIsoDate.setUTCHours(23, 0, 0, 0);

    const request = http.post(Http.apis.getAllTransaction);
    request.setBody({
      startDate: fromIsoDate.toISOString(),
      endDate: toIsoDate.toISOString(),
      rmid,
    });
    Http.loader(true);
    request.call({
      next: (res) => {
        setTransactionData(res.data.data.allData);
        Http.loader(false);
      },
      error: (error) => {
        setTransactionData([]);
        Http.loader(false);
      },
    });
  };

  static transformToLabelAndValue(data) {
    data.unshift({ NAME: "ALL", RMID: "ALL" });
    return data.map((el) => {
      return { label: el.NAME, value: el.RMID };
    });
  }
}
