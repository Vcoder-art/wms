import toast from "react-hot-toast";
import { Http, http } from "../http";

export class CampaignCtrl {
  static saveCampaign(body,redirect) {
    const request = http.post(Http.apis.saveCampaign);
    request.setBody(body);

    Http.loader(true);

    request.call({
      next: (res) => {
        redirect()
        Http.loader(false);
      },
      error:(err)=>{
        toast.error("Failed to saved campaign");
        Http.loader(false);
      }
    });
  }

  static getCampaign(setCampaignList) {
    const request = http.get(Http.apis.campaignList);
    Http.loader(true);
    request.call({
      next: (res) => {
        setCampaignList(res.data.data.campaignList)
        Http.loader(false);

      },
      error:(err)=>{
        toast.error("Failed to get campaign");
        Http.loader(false);
        setCampaignList([])
      }
    });
  }

  static deleteCampaign(fetchCampaign,id) {
    const request = http.post(Http.apis.deleteCampaign);
    request.setBody({id});
    Http.loader(true);
    request.call({
      next: (res) => {
        fetchCampaign()
        Http.loader(false);
      },
      error:(err)=>{
         Http.loader(false);
         toast.error("Failed to delete campaign.")
      }
    });
  }
}
