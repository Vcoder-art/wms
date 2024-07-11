import toast from "react-hot-toast";
import { Http, http } from "../../http";

export class TransactionDetailsReport {
  static getTransactionDetails(clientObject, setAllStatesValue) {
    const request = http.post(Http.apis.portfolioTransactionDetail);
    request.setBody({
      rta: clientObject.RTA,
      folio: clientObject.FOLIO,
      product: clientObject.PRODCODE,
      schemecode: clientObject.SCHEMECODE,
    });
    Http.loader(true);
    request.call({
      next: (res) => {
        setAllStatesValue(TransactionDetailsReport.transform(res.data));
        Http.loader(false);
      },
      error: (error) => {
        console.log(error);
        Http.loader(false);
      },
    });
  }

  static deleteTransaction({ ids, rta, init }) {
    const request = http.post(Http.apis.deleteTransaction);
    request.setBody({
      rta,
      ids: ids,
    });

    Http.loader(true);
    request.call({
      next: (res) => {
        toast.success("deleted successfully!")
        init();
      },
      error: (error) => {
        Http.loader(false);
      },
    });
  }

  static transform(data) {
    let sum = 0;

    data.transactiondata.forEach((el) => {
      if (el.nature === "SIP") {
        sum += el.unit;
      } else {
        sum -= el.unit;
      }
      el.balance = sum.toFixed(3);
    });

    return {
      totalUnits: sum.toFixed(3),
      amount: (sum * data.cnav.navrs).toFixed(3),
      data,
    };
  }
}
