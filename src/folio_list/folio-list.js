import { Http, http } from "../http";


export class FoliolistCtrl {

    static getFolioList(userid, setNewData, getFullFolioDetails) {
        const request = http.post(Http.apis.clientFolios);
        request.setBody(userid)
        Http.loader(true)
        request.call({
            next: (res) => {
                Http.loader(false)
                res.data.data.folioDetail.map((el, i) => {
                    el.serialNumber = i + 1;
                    el.folio = <span className="text-primary ps-2" role="button" onClick={() => getFullFolioDetails(el)}>{el.folio}</span>
                    el.show = <span className="text-primary ps-2" role="button" onClick={() => {
                        let copied_object = {...el,path:"folio-list"}
                        copied_object.folio = el.folio.props.children
                        
                        sessionStorage.setItem("transaction", JSON.stringify(copied_object));
                        window.open("/transaction-detail-report", "_blank");
                    }}>show</span>
                })
                setNewData(res.data.data.folioDetail)
            },
            error: (error) => {
                setNewData([])
                Http.loader(false)
            }
        })
    }

}