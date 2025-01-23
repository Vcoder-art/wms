import { React, useState } from "react";
import { RiMapPinUserFill } from "react-icons/ri";
import MDBDataTable from "react-data-table-component";
import Select from "react-select";
import { ClientMapping } from "../client-mapping/client-mapping";
import toast from "react-hot-toast";
import { columns } from "../client-mapping/table-columns";
import { ExcelDownloader } from "../uploader/excel-downloader";

const Client_Mapping = () => {
  const [applicant, setApplicant] = useState("");
  const [pan, setPan] = useState("");
  const [fromDate, setFromDate] = useState("1900-01-01");
  const [toDate, setToDate] = useState(
    new Date().toISOString().substring(0, 10)
  );
  const [list, setList] = useState([]);
  const [checkedList, setCheckedList] = useState([]);
  const [mergingIds, setmergingIds] = useState([]);
  const [body, setBody] = useState(null);
  const [client, setClient] = useState("");
  const [compactIds, setCompactIds] = useState(new Map());
  const [clearTableCheck, setClearTableCheck] = useState(false);
  const [MID, setMID] = useState("");

  const getRecords = (e) => {
    e.preventDefault();
    const clientMapping = new ClientMapping(applicant, pan, fromDate, toDate);
    clientMapping.validate();
    setClient(clientMapping);
    if (clientMapping.valid) {
      clientMapping.fetch(({ finalArray, compactIds }) => {
        setCompactIds(compactIds);
        setList(clientMapping.transform(finalArray));
      }, setList);
    } else {
      toast.error(clientMapping.errorMessage);
    }
  };

  const checkItem = (el) => {
    // console.log(el)
    // console.log(compactIds)
    setCheckedList(
      el.selectedRows.map((el) => {
        return {
          label: `${el.NAME} - ${el.PAN} - ${el.ADDRESS}`,
          value: el._id,
        };
      })
    );

    const tempArray = [];

    el.selectedRows.map((el) => {
      tempArray.push(...compactIds.get(`${el.NAME}/${el.PAN}/${el.ADDRESS1}`));
    });

    setmergingIds(tempArray);
  };

  const handleSelect = (e) => {
    setMID(e);
    const selectedData = list.find((el) => el._id == e.value);
    //remove this id from mergeIds
    const filteredMergeIds = mergingIds.filter((el) => el != selectedData._id);
    const body = {
      mergingIds: filteredMergeIds,
      seletedId: selectedData._id,
      pan: selectedData.PAN,
      name: selectedData.NAME,
      add1: selectedData.ADDRESS1,
      add2: selectedData.ADDRESS2,
      add3: selectedData.ADDRESS3,
    };
    setBody(body);
  };

  const submitMergeRequest = () => {
    ClientMapping.updateMerge(body, () => {
      client.fetch(({ finalArray, compactIds }) => {
        setClearTableCheck(!clearTableCheck);
        setCompactIds(compactIds);
        setList(client.transform(finalArray));
        setCheckedList([]);
        setmergingIds([]);
        setMID("");
        setBody(null);
      });
    });
  };

  return (
    <>
      <main id="main">
        <div className="content-wrapper">
          <div className="container-fluid">
            <div className="page-nav">
              <div className="row">
                <div className="col-lg-12">
                  <div className="page-header ms-2">
                    <h3 className="page-title">
                      <span className="page-title-icon bg-gradient-primary text-white me-2">
                        <span>
                          <RiMapPinUserFill size="20" />
                        </span>
                      </span>
                      Client Mapping
                    </h3>
                  </div>
                </div>
              </div>
            </div>

            <button
              className="btn btn-primary"
              onClick={() => ExcelDownloader.ExportToExcel(list, "client_data")}
              disabled={!list.length > 0}
            >
              Export Excel
            </button>

            <form className="row  mt-5 shadow-search" onSubmit={getRecords}>
              <div className="col-12 col-md-3">
                <label htmlFor="applicant">
                  <b>Applicant</b>
                </label>
                <input
                  value={applicant}
                  onChange={(e) => setApplicant(e.target.value)}
                  type="text"
                  className="form-control"
                />
              </div>
              <div className="col-12 col-md-3">
                <label htmlFor="applicant">
                  <b>PAN</b>
                </label>
                <input
                  value={pan}
                  onChange={(e) => setPan(e.target.value)}
                  type="text"
                  className="form-control"
                />
              </div>
              <div className="col-12 col-md-2">
                <label htmlFor="applicant">
                  <b>From</b>
                </label>
                <input
                  value={fromDate}
                  onChange={(e) => setFromDate(e.target.value)}
                  type="date"
                  className="form-control"
                />
              </div>
              <div className="col-12 col-md-2">
                <label htmlFor="applicant">
                  <b>To</b>
                </label>
                <input
                  value={toDate}
                  onChange={(e) => setToDate(e.target.value)}
                  type="date"
                  className="form-control"
                />
              </div>
              <div className="col-12 col-md-2 align-self-center mt-4">
                <button className="bg-gradient-primary text-white p-2 custom-button padding-btn ">
                  SHOW
                </button>
              </div>
            </form>

            <div className="row mt-5 clientmap">
              <div className="col-12 bg-white p-3 table-shadow mb-5">
                <MDBDataTable
                  fixedHeader={true}
                  data={list}
                  columns={columns}
                  tableFoot={false}
                  selectableRows
                  onSelectedRowsChange={checkItem}
                  clearSelectedRows={clearTableCheck}
                />
              </div>
            </div>

            <div className="row bg-white p-3 shadow-search mb-5">
              <div className="col-12 col-md-6">
                <Select
                  options={checkedList}
                  onChange={handleSelect}
                  value={MID}
                />
              </div>
              <div className="col-12 col-md-6">
                <button
                  className="text-white  custom-button  btn btn-success ms-0 ms-lg-3 col-12 col-md-3 mt-3 mt-lg-0"
                  onClick={submitMergeRequest}
                  disabled={!body}
                >
                  UPDATE
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default Client_Mapping;
