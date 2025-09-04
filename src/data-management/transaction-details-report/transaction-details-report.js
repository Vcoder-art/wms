import toast from "react-hot-toast";
import { Http, http } from "../../http";

export class TransactionDetailsReport {
  static getTransactionDetails(clientObject, setAllStatesValue) {
    const request = http.post(Http.apis.portfolioTransactionDetail);
    console.log("transobject", clientObject);
    if (
      clientObject.path === "data-management" ||
      clientObject.path === "folio-lookup"
    ) {
      request.setBody({
        rta: clientObject.RTA,
        folio: clientObject.FOLIO,
        product: clientObject.PRODCODE,
        schemecode: clientObject.SCHEMECODE,
      });
    } else if (
      clientObject.path === "reconcilation" ||
      clientObject.path === "folio-list"
    ) {
      request.setBody({
        rta: clientObject.rta,
        folio: clientObject.folio,
        product: clientObject.product,
        schemecode: clientObject.schemecode,
      });
    }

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

  static deleteTransaction({ ids, status, rta, init, folio, product }) {
    const request = http.post(Http.apis.deleteTransaction);
    request.setBody({
      rta,
      ids: ids,
      status,
      folio,
      product,
    });

    Http.loader(true);
    request.call({
      next: (res) => {
        toast.success("deleted successfully!");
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
