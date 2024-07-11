import { Http, http } from "../http";
import { Link } from "react-router-dom";
import { ExcelDownloader } from "../uploader/excel-downloader";

export class PortfolioController {
  static DownloadFamilyPortfolio(data) {
    const transformedData = data.map((el) => {
      return {
        gpan: el.Gpan,
        pan: el.Pan,
        name: el.Name,
      };
    });

    const request = http.post(Http.apis.downloadFamilyPortfolio);
    request.setBody(transformedData);
    Http.loader(true);
    request.call({
      next: (res) => {
        
const flattenData = (data) => {
  return data.flatMap((item) => {
    return [
      ...item.equity,
      ...item.totalequity,
      ...item.totaldebt,
      ...item.clientTotal,
    ];
  });
};
        ExcelDownloader.ExportToExcel(
          flattenData(res.data.portfolioValue),
          "FamilyData"
        );
        Http.loader(false);
      },
      error: () => Http.loader(false),
    });
  }

  static getFamilySnapshot(body, setFamilySnapshot) {
    const request = http.post(Http.apis.getFamilySnapshot);
    request.setBody({ pan: body.Pan });
    Http.loader(true);
    request.call({
      next: (res) => {
        setFamilySnapshot(res.data.finalArray);
        Http.loader(false);
      },
      error: () => Http.loader(false),
    });
  }

  static getFamilyPortfolio(body, setFamilyPortfolio) {
    const request = http.post(Http.apis.getFamilyPortfolio);
    request.setBody({ pan: body.Pan });
    Http.loader(true);
    request.call({
      next: (res) => {
        setFamilyPortfolio(res.data.finalArray);
        Http.loader(false);
      },
      error: () => Http.loader(false),
    });
  }

  static getDetailedPortfolio(body, setDetailedPortfolio, isScroll) {
    const request = http.post(Http.apis.getDetailedPortfolio);
    request.setBody({ pan: body.Pan, gpan: body.Gpan, name: body.Name });
    Http.loader(true);
    request.call({
      next: (res) => {
        setDetailedPortfolio(
          PortfolioController.transform(res.data.dataSent.data),
          {
            totalPurchase:
              res.data.dataSent.Totalpurchase.toLocaleString("en-IN"),
            totalMarketValue:
              res.data.dataSent.TotalMarketValue.toLocaleString("en-IN"),
            gainLoss: res.data.dataSent.Gainloss.toLocaleString("en-IN"),
            cagr: res.data.dataSent.finalcagr.toLocaleString("en-IN"),
          }
        );

        Http.loader(false);
        isScroll && window.scrollTo(0, document.body.scrollHeight);
      },
      error: () => Http.loader(false),
    });
  }

  static searchNameOrPan(data, setNameOrPanList) {
    const request = http.post(Http.apis.searchNameOrPan);
    request.setBody({ name: data });

    Http.loader(true);
    request.call({
      next: (res) => {
        setNameOrPanList(
          PortfolioController.dataTransformForSearch(res.data.data)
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

  static dataTransformForSearch = (data) => {
    const alreadyVisited = new Set();
    const tempArray = [];

    data.forEach((el) => {
      if (alreadyVisited.has(`${el.INVNAME}/${el.PAN}`)) {
        return false;
      }
      alreadyVisited.add(`${el.INVNAME}/${el.PAN}`);
      tempArray.push({
        value: { Name: el.INVNAME, Pan: el.PAN, Gpan: el.GPAN },
        label: `${el.INVNAME}/${el.PAN}`,
      });
      return true;
    });

    return tempArray;
  };
}
