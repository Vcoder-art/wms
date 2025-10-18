import { Http, http } from "../../http";

export class PortfolioDetailReport {
  static getPortfolioTransactionDetail(clientObject, setAllStatesValue) {
    const request = http.post(Http.apis.portfolioTransactionDetail);
    request.setBody({
      rta: clientObject.rta,
      folio: clientObject.folio,
      product: clientObject.productcode,
      schemecode: clientObject.ACCORD_SCHEMECODE,
    });
    Http.loader(true);
    request.call({
      next: (res) => {
        setAllStatesValue(PortfolioDetailReport.transform(res.data.data));

        Http.loader(false);
      },
      error: (error) => {
        console.log(error);
        Http.loader(false);
      },
    });
  }

  static transform(data) {
    console.log("data",data)
    let sum = 0;

    data.transactionData.forEach((el) => {
      if (el.nature === "SIP") {
        sum += el.unit;
      } else {
        sum -= el.unit;
      }
      el.balance = sum.toFixed(3);
    });

    return {
      totalUnits: sum.toFixed(3),
      amount: (sum * data.cnav).toFixed(3),
      data,
    };
  }
}
