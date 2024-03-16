import { Http, http } from "../http";
import {totalrow} from "../portfolio"

export class PortfolioController {
  static getFamilySnapshot(setFamilySnapshot) {
    const request = http.post(Http.apis.getFamilySnapshot);
    request.setBody({ pan: "DKMPS2157D" });
    Http.loader(true);
    request.call({
      next: (res) => {
        setFamilySnapshot(res.data.finalArray);
        Http.loader(false);
      },
      error: () => Http.loader(false),
    });
  }

  static getFamilyPortfolio(setFamilyPortfolio) {
    const request = http.post(Http.apis.getFamilyPortfolio);
    request.setBody({ pan: "DKMPS2157D" });
    Http.loader(true);
    request.call({
      next: (res) => {
        setFamilyPortfolio(res.data.finalArray);
        Http.loader(false);
      },
      error: () => Http.loader(false),
    });
  }

  static getDetailedPortfolio(setDetailedPortfolio) {
    const request = http.post(Http.apis.getDetailedPortfolio);
    request.setBody({ pan: "DKMPS2157D", gpan: "", name: "PALLAVI SINGH" });
    Http.loader(true);
    request.call({
      next: (res) => {
        totalrow.purchase = res.data.dataSent.Totalpurchase;
        totalrow.current_value = res.data.dataSent.TotalMarketValue;
        totalrow.gain_loss = res.data.dataSent.Gainloss;
        totalrow.cagr = res.data.dataSent.finalcagr;
        setDetailedPortfolio([...res.data.dataSent.data,totalrow]);
        Http.loader(false);
      },
      error: () => Http.loader(false),
    });
  }
}
