import toast from "react-hot-toast";
import { Http, http } from "../../http";


export class SideActionsCtrl {
    static getAmc(setAmc) {
        const request = http.get(Http.apis.getAmcs);
        Http.loader(true);
        request.call({
            next: (res) => {
                Http.loader(false);
                setAmc(
                    SideActionsCtrl.transformList(res.data.data.amcList, {
                        label: "s_name",
                        value: "rta",
                    })
                );
            },
            error: (err) => {
                Http.loader(false);
                setAmc([]);
            },
        });
    }

    static triggerAction(action,amc,rta,pattern) {
          let request = http.post(Http.apis.removeSlashFromFolio);
          request.setBody({action,amc,rta,pattern})
          Http.loader(true)

          request.call({
            next:(res)=>{
              Http.loader(false)  
              toast.success(res.data.msg)
            },
            error:(err)=>{
              Http.loader(false)  
              toast.error(err.response.data.msg);
            }
          })
    }

    static transformList(data, { label, value }) {
        return data.map((el) => {
            return { label: el[label], value: el[value] };
        });
    }

}