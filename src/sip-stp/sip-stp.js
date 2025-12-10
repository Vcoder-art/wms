import { Http, http } from "../http";
import { toast } from "react-hot-toast";

export class SipStpController {
  static getAllData = ({ fromDate, toDate, transType }, setClientList) => {
    const fromIsoDate = new Date(fromDate);
    const toIsoDate = new Date(toDate);
    toIsoDate.setUTCHours(23, 0, 0, 0);

    const request = http.post(Http.apis.getAllSipStp);
    request.setBody({
      startDate: fromIsoDate.toISOString(),
      endDate: toIsoDate.toISOString(),
      trans_type: transType,
    });
    Http.loader(true);
    request.call({
      next: (res) => {
        setClientList(
          res.data.data.allData,
          SipStpController.totalCountOfAmountOfAllData(res.data.data.allData)
        );
        Http.loader(false);
      },
      error: (error) => {
        toast.error("data not found!");
        setClientList([], 0);
        Http.loader(false);
      },
    });
  };

  static getClientWiseData = (
    { fromDate, toDate, clientTransType, client },
    setClientWiseList
  ) => {
    const fromIsoDate = new Date(fromDate)
    const toIsoDate = new Date(toDate)
    toIsoDate.setUTCHours(23, 0, 0, 0);


    const request = http.post(Http.apis.getSipStpClientWise);
    request.setBody({
      startDate: fromIsoDate.toISOString(),
      endDate: toIsoDate.toISOString(),
      pan: client.Pan,
      name: client.Name,
      trans_type: clientTransType,
    });
    Http.loader(true);
    request.call({
      next: (res) => {
        setClientWiseList(res.data.data.groupedData);
        Http.loader(false);
      },
      error: (error) => {
        toast.error("data not found!");
        Http.loader(false);
      },
    });
  };

  static totalCountOfAmountOfAllData(data) {
    let count = 0;
    data.forEach((el) => {
      count += el.AMOUNT;
    });
    return count;
  }

  // static transform(data) {
  //   data.forEach((el) => {
  //     el.TRADDATE = new Date();
  //   });
  //   return data
  // }
}
