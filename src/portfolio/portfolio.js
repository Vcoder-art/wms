import { Http, http } from "../http";
import { Link } from "react-router-dom";
import { ExcelDownloader } from "../uploader/excel-downloader";
import { excelForPortfolio } from "../uploader/new-excel-downloader";
import toast from "react-hot-toast";
import { DownloadGzipPdf } from "../utils/pdf-decompresser";

export class PortfolioController {
  static DownloadFamilyPortfolio(familyPortfolio, owner) {
    const transformedData = familyPortfolio.map((el) => {
      return {
        gpan: el.Gpan,
        pan: el.Pan,
        name: el.Name,
      };
    });

    const request = http.post(Http.apis.downloadFamilyPortfolio);
    request.setBody({
      data: transformedData,
      pan: owner.value.Pan,
      name: owner.value.Name,
    });
    Http.loader(true);
    request.call({
      next: (res) => {
        excelForPortfolio(res, owner.value.Name);
        Http.loader(false);
      },
      error: () => Http.loader(false),
    });
  }

  static getFamilySnapshot(body, setFamilySnapshot) {
    const request = http.post(Http.apis.getFamilySnapshot);

    request.setBody({ pan: body.Pan ? body.Pan : body.Gpan });
    Http.loader(true);
    request.call({
      next: (res) => {
        setFamilySnapshot(res.data.data.totalPortfolio);
        Http.loader(false);
      },
      error: () => {
        setFamilySnapshot("");
        toast.error("Sorry data not found.");
        Http.loader(false);
      },
    });
  }

  static getFamilyPortfolio(body, setFamilyPortfolio) {
    const request = http.post(Http.apis.getFamilyPortfolio);
    request.setBody({ pan: body.Pan ? body.Pan : body.Gpan });
    Http.loader(true);
    request.call({
      next: (res) => {
        setFamilyPortfolio(res.data.data.familyPortfolio);
        Http.loader(false);
      },
      error: () => {
        setFamilyPortfolio([]);
        Http.loader(false);
      },
    });
  }

  static getDetailedPortfolio(
    body,
    setDetailedPortfolio,
    isScroll,
    clearDetailedPortfolio
  ) {
    const request = http.post(Http.apis.getDetailedPortfolio);
    request.setBody({ pan: body.Pan, gpan: body.Gpan, name: body.Name });
    Http.loader(true);
    request.call({
      next: (res) => {
        console.log("dsdfs",res.data.data)
        setDetailedPortfolio(
          PortfolioController.transform(res.data.data.totalPortfolio.detailedPortfolio),
          {
            totalPurchase:
              res.data.data.totalPortfolio.Totalpurchase.toLocaleString("en-IN"),
            totalMarketValue:
              res.data.data.totalPortfolio.TotalMarketValue.toLocaleString("en-IN"),
            gainLoss:  res.data.data.totalPortfolio.Gainloss.toLocaleString("en-IN"),
            cagr:  res.data.data.totalPortfolio.finalcagr.toLocaleString("en-IN"),
          }
        );

        Http.loader(false);
        isScroll && window.scrollTo(0, 500);
      },
      error: () => {
        clearDetailedPortfolio();
        Http.loader(false);
      },
    });
  }

  static searchNameOrPan(data, setNameOrPanList) {
    const request = http.post(Http.apis.searchNameOrPan);
    request.setBody({ name: data });

    Http.loader(true);
    request.call({
      next: (res) => {
        setNameOrPanList(
          PortfolioController.dataTransformForSearch(res.data.data.searchData)
        );
        Http.loader(false);
      },
      error: (error) => {
        setNameOrPanList([]);
        Http.loader(false);
      },
    });
  }

  static transform(data) {
    //"DEBT,OTHER"

    const equity = {
      total: { purchase: 0, marketValue: 0, gainLoss: 0 },
      data: [],
    };

    const debt = {
      total: { purchase: 0, marketValue: 0, gainLoss: 0 },
      data: [],
    };
    const other = {
      total: { purchase: 0, marketValue: 0, gainLoss: 0 },
      data: [],
    };

    data.forEach((el) => {
      el.scheme_name = (
        <span
          className="text-primary ps-2"
          role="button"
          onClick={() => {
            sessionStorage.setItem("portfolio", JSON.stringify(el));
            window.open("/portfolio-detail-report", "_blank");
          }}
        >
          show details
        </span>
      );
      el.finalcagr = +el.finalcagr.toFixed(2);
      el.purchase = +el.purchase.toFixed(2);
      el.gain_loss = +(el.currentvalue - el.purchase).toFixed(2);
      el.currentvalue = +el.currentvalue.toFixed(2);
      el.absolute = +el.absolute.toFixed(2);

      if (el.assettype === "EQUITY") {
        equity.data.push(el);
        equity.total.gainLoss += el.gain_loss;
        equity.total.marketValue += el.currentvalue;
        equity.total.purchase += el.purchase;
      } else if (el.assettype === "DEBT") {
        debt.data.push(el);
        debt.total.gainLoss += el.gain_loss;
        debt.total.marketValue += el.currentvalue;
        debt.total.purchase += el.purchase;
      } else {
        other.data.push(el);
        other.total.gainLoss += el.gain_loss;
        other.total.marketValue += el.currentvalue;
        other.total.purchase += el.purchase;
      }
    });

    return { equity, debt, other };
  }

  static nameCreater = (data) => {
    if (!data.PAN) {
      return `${data.INVNAME}/${data.GPAN}`;
    } else {
      return `${data.INVNAME}/${data.PAN}`;
    }
  };

  static panChecker = (data) => {
    if (!data.GPAN && !data.PAN) return true;
    else return false;
  };

  static dataTransformForSearch = (data) => {
    const alreadyVisited = new Set();
    const tempArray = [];

    data.forEach((el) => {
      if (alreadyVisited.has(PortfolioController.nameCreater(el))) {
        return false;
      }
      alreadyVisited.add(PortfolioController.nameCreater(el));
      tempArray.push({
        value: {
          Name: el.INVNAME,
          Pan: el.PAN,
          Gpan: el.GPAN,
          disabled: PortfolioController.panChecker(el),
        },
        label: PortfolioController.nameCreater(el),
      });
      return true;
    });

    return tempArray;
  };

  static downloadPDF(familyPortfolio, owner) {
    const transformedData = familyPortfolio.map((el) => {
      return {
        gpan: el.Gpan,
        pan: el.Pan,
        name: el.Name,
      };
    });
    Http.loader(true);
    DownloadGzipPdf(Http.apis.testingPDF, {
      data: transformedData,
      pan: owner.Pan,
      name: owner.Name,
    });
  }

  static downloadPDFSummary(familyPortfolio, owner) {
    const transformedData = familyPortfolio.map((el) => {
      return {
        gpan: el.Gpan,
        pan: el.Pan,
        name: el.Name,
      };
    });
    Http.loader(true);
    DownloadGzipPdf(Http.apis.summaryPDF, {
      data: transformedData,
      pan: owner.Pan,
      name: owner.Name,
    });
  }
}
