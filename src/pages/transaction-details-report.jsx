import React, { useEffect, useState } from "react";
import { FaChartLine } from "react-icons/fa";
import MDBDataTable from "react-data-table-component";
import {
  TransactionDetailsReport,
  transactionColumns,
} from "../data-management";
import AreYouSure from "../components/are-you-sure";

const Transaction_Detail_Report = () => {
  const [cNav, setCNav] = useState("");
  const [folioData, setFolioData] = useState("");
  const [transactionData, setTransactionData] = useState([]);
  const [amount, setAmount] = useState("");
  const [totalUnits, setTotalUnits] = useState(0);
  const [selectedRows, setSelectedRows] = useState([]);
  const [toggledClearRows, setToggleClearRows] = React.useState(false);
  const [RTA, setRTA] = useState("");
  const [popup, setPopup] = useState(false);
  const [tableKey, setTableKey] = useState(0);

  const state = JSON.parse(sessionStorage.getItem("transaction"));
  
  // console.log(state)

  useEffect(() => {
    initList();
  }, []);

  const initList = () => {
    TransactionDetailsReport.getTransactionDetails(state, setAllStatesValue);
  };

  const setAllStatesValue = ({
    totalUnits,
    amount,
    data: { cnav, foliodata, transactiondata: data, rta },
  }) => {
    setCNav(cnav);
    setFolioData(foliodata);
    setTransactionData(data);
    setAmount(amount);
    setTotalUnits(totalUnits);
    setRTA(rta);
  };

  const deleteTransaction = () => {
    setPopup(true);
  };
  
  console.log(state)

  const onDeleteAttempt = (result) => {
    if (result) {
      setToggleClearRows(!toggledClearRows);
      TransactionDetailsReport.deleteTransaction({
        ids: selectedRows,
        status: folioData.ACCORD_STATUS,
        rta: RTA,
        folio:state.folio ?state.folio :state.FOLIO,
        product:state.product?state.product:state.PRODCODE,
        clientObject: state,
        init: () => {
          setSelectedRows([]);
          setTableKey(prev => prev + 1);
          initList();
        },
      });
    }
  };

  const togglingDeleteIds = (e)=> {
    console.log(e)
    setSelectedRows(e.selectedRows.map((el) => el._id));
  }

  return (
    <>
      <main id="main">
        <AreYouSure
          setShow={setPopup}
          show={popup}
          callBack={onDeleteAttempt}
          message={"Are you sure want to delete this transaction ?"}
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
                          <FaChartLine size="23" />
                        </span>
                      </span>
                      Transaction Detail Report
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="row  mt-5 shadow-search p-report">
            <div className="col-12 table-responsive">
              <table className="table table-bordered mb-0">
                <tr>
                  <th className="min-10">Name</th>
                  <td className="min-10">{folioData.name}</td>
                  <th className="min-10">Folio Number</th>
                  <td className="min-10">{folioData.folio}</td>
                </tr>
                <tr>
                  <th>Scheme Name</th>
                  <td>{folioData.scheme}</td>
                  <th>MOH</th>
                  <td>{folioData.moh}</td>
                </tr>
                <tr>
                  <th>Nominee</th>
                  <td>{folioData.nominee}</td>
                  <th>Bank</th>
                  <td>{folioData.bank}</td>
                </tr>
              </table>
            </div>
          </div>

          <section className="upload-recm my-5 portfolio">
            <button
              disabled={selectedRows.length < 1}
              className="btn btn-danger m-2"
              onClick={deleteTransaction}
            >
              Delete
            </button>
            <div className="container-fluid">
              <div className="row table-shadow bg-white  px-3 py-3">
                <div className="col-12">
                  <MDBDataTable
                    key={tableKey} 
                    data={transactionData}
                    columns={transactionColumns}
                    selectableRows
                    onSelectedRowsChange={togglingDeleteIds}
                    sortable={true}
                    pagination
                    paginationPerPage={50}
                  />
                </div>
              </div>
            </div>

            <div className="table-responsive portfolio3">
              <table className="table">
                <tbody>
                  <tr className="bg-total">
                    <th className="ps-3">Current Value</th>
                    <th></th>

                    <th>{amount}</th>
                    <th>{cNav}</th>
                    <th>{totalUnits}</th>
                    <th></th>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </main>
    </>
  );
};

export default Transaction_Detail_Report;
