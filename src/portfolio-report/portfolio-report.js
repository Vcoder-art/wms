import { http, Http } from "../http";

export class PortfolioReportCtrl {
  static getUserPortfolio(userids, setUserList) {
    const request = http.post(Http.apis.getUserPortfolio);
    request.setBody({ userids });

    Http.loader(true);

    request.call({
      next: (res) => {
        setUserList(res.data.data.portfolio);
        Http.loader(false);
      },
      error: (err) => {
        console.log(err);
        setUserList([])
        Http.loader(false);
      },
    });
  }
}
