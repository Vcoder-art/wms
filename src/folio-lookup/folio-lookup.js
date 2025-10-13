import { Link } from "react-router-dom";
import { Http, http } from "../http";
import { toast } from "react-hot-toast";

class FolioLookupCtrl {
  static folioLookup(body, setFolioList, getFullFolioDetails) {
    const request = http.post(Http.apis.folioLookup);
    request.setBody(body);
    Http.loader(true);
    request.call({
      next: (res) => {
        Http.loader(false);
        setFolioList(
          FolioLookupCtrl.transformFolioList(
            res.data.data.clientDetails,
            getFullFolioDetails
          )
        );
      },
      error: (err) => {
        Http.loader(false);
        setFolioList([]);
      },
    });
  }

  static getAmcs(setAmcs) {
    const request = http.get(Http.apis.getAmcs);
    Http.loader(true);
    request.call({
      next: (res) => {
        Http.loader(false);
        setAmcs(
          FolioLookupCtrl.transformList(res.data.data.amcList, {
            label: "s_name",
            value: "amc_code",
          })
        );
      },
      error: (err) => {
        Http.loader(false);
        setAmcs([]);
      },
    });
  }

  static getSchemes(amccode, setSchemes) {
    const request = http.post(Http.apis.getSchemes);
    request.setBody({ amccode });
    Http.loader(true);
    request.call({
      next: (res) => {
        Http.loader(false);
        setSchemes(
          FolioLookupCtrl.transformList(res.data.data.schemeDetails, {
            label: "s_name",
            value: "schemecode",
          })
        );
      },
      error: (err) => {
        Http.loader(false);
        setSchemes([]);
      },
    });
  }

  static transformFolioList(data, getFullFolioDetails) {
    return data.map((el) => {
      el.path = "folio-lookup";

      el.showDetails = (
        <span
          className="text-primary ps-2"
          role="button"
          onClick={() => {
            sessionStorage.setItem("transaction", JSON.stringify(el));
            window.open("/transaction-detail-report", "_blank");
          }}
        >
          show details
        </span>
      );

      el.folio = (
        <span
          className="text-primary ps-2"
          role="button"
          onClick={() => getFullFolioDetails(el)}
        >
          {el.FOLIO}
        </span>
      );
      return el;
    });
  }

  static getFullFolioDetails(data, setFolioDetails, setPopup) {
    const request = http.post(Http.apis.getFullFolioDetails);
    request.setBody({
      rta: data.RTA,
      folio: data.FOLIO,
      product: data.PRODCODE,
    });

    Http.loader(true);
    request.call({
      next: (res) => {
        setFolioDetails(res.data.data.clientDetails);
        setPopup(true);
        Http.loader(false);
      },
      error: (error) => {
        setFolioDetails("");
        Http.loader(false);
      },
    });
  }

  static transformList(data, { label, value }) {
    return data.map((el) => {
      return { label: el[label], value: el[value] };
    });
  }
}

export { FolioLookupCtrl };
