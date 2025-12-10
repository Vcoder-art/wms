import { http, Http } from "../http";
import toast from "react-hot-toast";

export class TaxSavingController {
  
  static getAllData = (date, setClientList) => {
    const splittedDate = date.split("-");
    const request = http.post(Http.apis.getAllTaxSaving);
    request.setBody({ fromyear: splittedDate[0], toyear: splittedDate[1] });
    Http.loader(true);
    request.call({
      next: (res) => {
        setClientList(res.data.data.taxSavingData);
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
    
    const request = http.post(Http.apis.getTaxSavingUserwise);
    request.setBody({
      fromyear: splittedDate[0],
      toyear: splittedDate[1],
      pan: body.Pan,
      name:body.Name
    });
    Http.loader(true);
    request.call({
      next: (res) => {
        setClientWiseList(res.data.data.groupedData);
        Http.loader(false);
      },
      error: (error) => {
        Http.loader(false);
        toast.error("data not found!");
      },
    });
  };
}
