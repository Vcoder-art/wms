import { MDBDataTable } from "mdbreact"
import { data } from "../folio_list"
import { useEffect, useState } from "react";
import { FoliolistCtrl } from "../folio_list";
import { MdSavings } from "react-icons/md";
import { Button } from "react-bootstrap";
import { ExcelDownloader } from "../uploader/excel-downloader";


function FolioList() {

    const [userData, setUserData] = useState(data);
    const userid = sessionStorage.getItem("folioUserId")


    useEffect(() => {
        FoliolistCtrl.getFolioList({userid:parseInt(userid) }, (newData) => setUserData({ ...userData, rows: newData }))
    }, [])


    return <main id="main">
        <div className="content-wrapper">
            <div className="page-nav">
                <div className="container-fluid">
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="page-header ms-2">
                                <h3 className="page-title">
                                    <span className="page-title-icon bg-gradient-primary text-white me-2">
                                        <span>
                                            <MdSavings size="23" />
                                        </span>
                                    </span>
                                    Folio List
                                </h3>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="row justify-content-center mt-5">
                <div className="col-12">
                    <Button variant="primary" className="set-padding-font" disabled={userData.rows.length < 1} onClick={()=>ExcelDownloader.ExportToExcel(userData.rows,"foliolist")}>export excel</Button>
                </div>
                <div className="col-12 ">
                    <div className="row justify-content-center">
 
                        <MDBDataTable
                            data={userData}
                            tableFoot={false}
                            responsive
                            paging={false}
                        />
                    </div>
                </div>
            </div>
        </div>
    </main>
}
export default FolioList;
