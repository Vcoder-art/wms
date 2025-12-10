import { Http, http } from "../http";
import { toast } from "react-hot-toast";

export class DividendController {
  static getAllData = (date, setClientList) => {
    const splittedDate = date.split("-");
    const request = http.post(Http.apis.getAllDividend);
    request.setBody({ fromyear: splittedDate[0], toyear: splittedDate[1] });
    Http.loader(true);
    request.call({
      next: (res) => {
        setClientList(res.data.data.dividendAll);
        Http.loader(false);
      },
      error: (error) => {
        setClientList([]);
        toast.error("Data Not Found!");
        Http.loader(false);
      },
    });
  };

  static getClientWiseData = (date, body, setClientWiseList) => {
    const splittedDate = date.split("-");
    const request = http.post(Http.apis.getDividendUserwise);
    request.setBody({
      fromyear: splittedDate[0],
      pan: body.Pan,
      toyear: splittedDate[1],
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
