import { MDBDataTable } from "mdbreact"
import { data } from "../folio_list"
import { useEffect, useState } from "react";
import { FoliolistCtrl } from "../folio_list";
import { MdSavings } from "react-icons/md";
import { Button } from "react-bootstrap";
import { ExcelDownloader } from "../uploader/excel-downloader";
import { DataManagement } from "../data-management"
import DetailsPopup from "../components/details";


function FolioList() {

    const [userData, setUserData] = useState(data);
    const userid = sessionStorage.getItem("folioUserId")
    const [popup, setPopup] = useState(false);
    const [fullFolioDetails, setFullFolioDetails] = useState("");


    useEffect(() => {
        FoliolistCtrl.getFolioList({ userid: parseInt(userid) }, (newData) => setUserData({ ...userData, rows: newData }), getFullFolioDetails)
    }, [])

    const getFullFolioDetails = (el) => {
        el.FOLIO = el.folio.props.children;
        el.RTA = el.rta;
        el.PRODCODE = el.product;
        DataManagement.getFullFolioDetails(el, setFullFolioDetails, setPopup);
    };

    const downloadExcel = () => {
        let newCloned = JSON.parse(JSON.stringify(userData.rows))
        newCloned.forEach((el) => {
            el.folio = el.folio.props.children
            el.aum = el.amount
            delete el.amount;
            delete el.serialNumber;
            delete el.show
        })
        ExcelDownloader.ExportToExcel(newCloned, "foliolist", [
            "folioname",
            "mappedname",
            "pan",
            "folio",
            "product",
            "scheme",
            "unit",
            "aum",
            "email",
            "mobile",
            "dob",
            "modeofhold",
            "status",
            "add1",
            "add2",
            "add3",
            "pincode",
            "city",
            "state",
            "country",
            "bank",
            "account",
            "account_type",
            "ifsc",
            "badd1",
            "badd2",
            "badd3",
            "bcity",
            "jtname1",
            "jtpan1",
            "jtname2",
            "jtpan2",
            "gname",
            "gpan",
            "nominee1",
            "nominee1_rel",
            "nominee2",
            "nominee2_rel",
            "nominee3",
            "nominee3_rel",
            "occupation",
            "rm",
            "rmid"
        ])

    }


    return <main id="main">
        <DetailsPopup
            setShow={setPopup}
            show={popup}
            data={fullFolioDetails}
        />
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
                    <Button variant="primary"
                        className="set-padding-font"
                        disabled={userData.rows.length < 1}
                        onClick={downloadExcel}>export excel</Button>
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
