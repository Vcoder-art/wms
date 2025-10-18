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
        setAllStatesValue(TransactionDetailsReport.transform(res.data.data));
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


/*


{
    "success": true,
    "msg": "Success",
    "cnav": 2038.284,
    "foliodata": {
        "folio": "35661069/33",
        "product": "H02",
        "pan": "DKMPS2157D",
        "scheme": "HDFC Flexi Cap Fund(G)",
        "name": "PALLAVI SINGH",
        "jtname1": "",
        "jtname2": "",
        "nominee": "KETAN KUMAR SINGH",
        "nominee2": "",
        "nominee3": "",
        "moh": "SI",
        "bank": "PUNJAB NATIONAL BANK  RETAIL BANKING",
        "bankaccount": "6618000400005961",
        "bankaccounttype": "SB",
        "ACCORD_STATUS": "Active"
    },
    "transactiondata": [
        {
            "_id": "6852568f447880fdb80eb68c",
            "navdate": "2025-06-16",
            "desc": "SIP",
            "nature": "SIP",
            "amount": 2000,
            "nav": 1960.938,
            "unit": 1.02,
            "ACCORD_STATUS": "Active"
        },
        {
            "_id": "68788498b4c72e0f1738bf4a",
            "navdate": "2025-07-16",
            "desc": "SIP",
            "nature": "SIP",
            "amount": 2000,
            "nav": 1993.278,
            "unit": 1.003,
            "ACCORD_STATUS": "Active"
        },
        {
            "_id": "68a40538b0a94695d4f6a87f",
            "navdate": "2025-08-18",
            "desc": "SIP",
            "nature": "SIP",
            "amount": 2000,
            "nav": 1999.869,
            "unit": 1,
            "ACCORD_STATUS": "Active"
        },
        {
            "_id": "68c8fc5e559b7551ccd9e4f4",
            "navdate": "2025-09-15",
            "desc": "SIP",
            "nature": "SIP",
            "amount": 2000,
            "nav": 2019.344,
            "unit": 0.99,
            "ACCORD_STATUS": "Active"
        }
    ],
    "rta": "CAMS"
}

*/