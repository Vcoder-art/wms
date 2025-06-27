import { Http, http } from "../http";


export class FoliolistCtrl {

    static getFolioList(userid, setNewData) {
        const request = http.post(Http.apis.clientFolios);
        request.setBody(userid)
        Http.loader(true)
        request.call({
            next: (res) => {
                Http.loader(false)
                res.data.folioDetail.map((el,i)=>{
                     el.serialNumber = i+1;
                })
                setNewData(res.data.folioDetail)
            },
            error: (error) => {
                setNewData([])
                Http.loader(false)   
            }
        })
    }

}