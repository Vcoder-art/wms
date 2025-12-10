import toast from "react-hot-toast";
import { Http, http } from "../http";

export class TransactionController {

  static getAllData = ({ fromDate, toDate }, setClientList) => {
    const fromIsoDate = new Date(fromDate);
    const toIsoDate = new Date(toDate);
    toIsoDate.setUTCHours(23, 0, 0, 0);

    const request = http.post(Http.apis.getAllTransaction);
    request.setBody({
      startDate: fromIsoDate.toISOString(),
      endDate: toIsoDate.toISOString(),
    });
    Http.loader(true);
    request.call({
      next: (res) => {
        setClientList(res.data.data.allData);
        Http.loader(false);
      },
      error: (error) => {
        Http.loader(false);
      },
    });
  };

  static getClientWiseData = (
    { fromDate, toDate },
    body,
    setClientWiseList
  ) => {
    const request = http.post(Http.apis.getTransactionClientWise);

    const fromIsoDate = new Date(fromDate);
    const toIsoDate = new Date(toDate);
    toIsoDate.setUTCHours(23, 0, 0, 0);


    request.setBody({
      startDate: fromIsoDate.toISOString(),
      endDate: toIsoDate.toISOString(),
      pan: body.Pan,
      name: body.Name,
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
}

export const yesterday = new Date(Date.now() - 86400000)
  .toISOString()
  .split("T")[0];

// const today = new Date();

// // Set the day to the first of the month
// const firstDay = new Date(today.getFullYear(), today.getMonth(), 1);
// console.log(firstDay.toDateString())

export const currentDate = new Date(Date.now()).toISOString().split("T")[0];
