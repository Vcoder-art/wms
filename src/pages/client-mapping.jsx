import { React, useState } from "react";
import { RiMapPinUserFill } from "react-icons/ri";
import { MDBDataTable } from "mdbreact";
import Select from "react-select";
import { ClientMapping } from "../client-mapping/client-mapping";
import toast from "react-hot-toast";
import { columns } from "../client-mapping/table-columns";

const Client_Mapping = () => {
  const [applicant, setApplicant] = useState("");
  const [pan, setPan] = useState("");
  const [fromDate, setFromDate] = useState("2017-01-01");
  const [toDate, setToDate] = useState(
    new Date().toISOString().substring(0, 10)
  );
  const [list, setList] = useState([]);
  const [checkedList, setCheckedList] = useState([]);
  const [mergingIds, setmergingIds] = useState([]);
  const [body,setBody] = useState(null)

  const data = {
    columns,
    rows: list,
  };

  const getRecords = () => {
    const clientMapping = new ClientMapping(applicant, pan, fromDate, toDate);
    clientMapping.validate();
    if (clientMapping.valid) {
      clientMapping.fetch((res) => {
        setList(clientMapping.transform(res, checkItem));
      });
    } else {
      toast.error(clientMapping.errorMessage);
    }
  };

  const checkItem = (el) => {
    let existingIndex = null;
    for (let i = 0; i < checkedList.length; i++) {
      if (checkedList[i].value === el._id) {
        existingIndex = i;
        break;
      }
    }
    if (existingIndex != null) {
      checkedList.splice(existingIndex, 1);
      mergingIds.splice(existingIndex, 1);
      setCheckedList([...checkedList]);
    } else {
      const item = {
        label: `${el.NAME} - ${el.PAN} - ${el.ADDRESS}`,
        value: el._id,
      };
      checkedList.push(item);
      mergingIds.push(el._id);
      setCheckedList([...checkedList]);
    }
  };

  const handleSelect = (e) => {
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
    ClientMapping.updateMerge(body)
  }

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

            <div className="row  mt-5 shadow-search">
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
                <button
                  onClick={getRecords}
                  className="bg-gradient-primary text-white p-2 custom-button padding-btn "
                >
                  SHOW
                </button>
              </div>
            </div>

            <div className="row mt-5 clientmap">
              <div className="col-12 bg-white p-3 table-shadow mb-5">
                <MDBDataTable
                  data={data}
                  tableFoot={false}
                  responsive
                  checkbox
                />
              </div>
            </div>

            <div className="row bg-white p-3 shadow-search mb-5">
              <div className="col-12 col-md-6">
                <Select options={checkedList} onChange={handleSelect} />
              </div>
              <div className="col-12 col-md-6">
                <button className="text-white  custom-button  btn btn-success ms-0 ms-lg-3 col-12 col-md-3 mt-3 mt-lg-0" onClick={submitMergeRequest} disabled={!body}>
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