import { React, useEffect, useState } from "react";
import { RiUserSearchFill } from "react-icons/ri";
import { FolioCamsMapping } from "../upload-folios/trans-mapping/folio-trans-cams-mapping";
import toast from "react-hot-toast";

const FolioTransCamsMapping = () => {
  const [foliosList, setFoliosList] = useState([]);
  const [applicantName, setApplicantName] = useState("");
  const [newClientList, setNewClientList] = useState([]);
  const [mergingId, setMergingId] = useState("");
  const [mergingClient, setMergingClient] = useState("");
  const [compactIds, setCompactIds] = useState(new Map());

  const [pan, setPan] = useState("");

  useEffect(() => {
    FolioCamsMapping.getNewFolioList(foliosCallBack);
  }, []);

  const foliosCallBack = ({ finalArray, compactIds }) => {
    setFoliosList(finalArray);
    setCompactIds(compactIds);
  };

  const onNewClientClick = (el) => {
    FolioCamsMapping.newClientApi(
      compactIds.get(`${el.INV_NAME}/${el.PAN_NO}`),
      foliosCallBack
    );
  };

  const onShowClient = () => {
    const folioCamsMapping = new FolioCamsMapping(applicantName, pan);
    folioCamsMapping.isDoneToSubmit();
    if (folioCamsMapping.valid) {
      folioCamsMapping.fetchClient(handleNewClientList);
    } else {
      toast.error(folioCamsMapping.errorMessage);
    }
  };

  const handleNewClientList = (list) => {
    setMergingClient("");
    setNewClientList(list);
    setTimeout(() => {
      window.scrollTo(0, document.body.scrollHeight);
    }, 1000);
  };

  const onMergingClient = () => {
    const body = {
      // mergingIds: [mergingId.id],
      mergingIds: compactIds.get(`${mergingId.INV_NAME}/${mergingId.pan}`),
      seletedId: mergingClient._id,
      pan: mergingClient.PAN,
      name: mergingClient.NAME,
      add1: mergingClient.ADDRESS1,
      add2: mergingClient.ADDRESS2,
      add3: mergingClient.ADDRESS3,
      rta: "CAMS",
      userid: mergingClient.USER_ID,
    };
    FolioCamsMapping.merge(body, clearForm);
  };

  const clearForm = () => {
    setPan("");
    setApplicantName("");
    FolioCamsMapping.getNewFolioList(foliosCallBack);
    setNewClientList([]);
  };

  return (
    <>
      <main id="main">
        <div className="content-wrapper">
          <div className="page-nav">
            <div className="container-fluid">
              <div className="row">
                <div className="col-lg-12">
                  <div className="page-header ms-2">
                    <h3 className="page-title">
                      <span className="page-title-icon bg-gradient-primary text-white me-2">
                        <span>
                          <RiUserSearchFill size="20" />
                        </span>
                      </span>
                      TRANS CAMS CLIENT MAPPING
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="row justify-content-center mt-5 fcm">
            <div className="col-11 ">
              <div className="row shadowc bg-white px-3 ">
                <div className="col-12 table-responsive mx-144t mx-h-500">
                  <table className="table text-center ">
                    <thead className="sticky-table">
                      <tr>
                        <th>Select</th>
                        <th>S.No</th>
                        <th>NAME</th>
                        <th>PAN</th>
                        <th>FOLIO</th>
                        <th>ADDRESS</th>
                        <th>GPAN</th>
                        <th>PRODUCT</th>
                      </tr>
                    </thead>
                    <tbody>
                      {foliosList.map((el, i) => {
                        return (
                          <tr key={el._id}>
                            <td>
                              <input
                                type="radio"
                                value={JSON.stringify({
                                  id: el._id,
                                  pan: el.PAN_NO,
                                  FOLIOCHK: el.FOLIOCHK,
                                  INV_NAME: el.INV_NAME,
                                  PRODUCT: el.PRODUCT,
                                })}
                                onChange={(e) => {
                                  setMergingId(JSON.parse(e.target.value));
                                }}
                                name="folio"
                                id=""
                              />
                            </td>
                            <td>
                              <b>{i + 1}. </b>
                            </td>
                            <td>{el.INV_NAME} </td>
                            <td> {el.PAN_NO} </td>
                            <td>{el.FOLIOCHK} </td>
                            <td>{el.ADDRESS1}</td>
                            <td>{el.GUARD_PAN ? el.GUARD_PAN : "-"}</td>
                            <td>
                              <button
                                onClick={() => onNewClientClick(el)}
                                className="bg-gradient-primary text-white p-2 custom-button custom-btnsm"
                              >
                                NEW CLIENT
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="row shadowc bg-white py-5 mt-5">
                <div className="col-4">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Applicant"
                    value={applicantName}
                    onChange={(e) => setApplicantName(e.target.value)}
                  />
                </div>
                <div className="col-4">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="PAN"
                    value={pan}
                    onChange={(e) => setPan(e.target.value.toUpperCase())}
                  />
                </div>
                <div className="col-4 align-self-center">
                  <button
                    onClick={onShowClient}
                    disabled={pan || applicantName ? false : true}
                    className={`${
                      pan || applicantName ? "" : "disabled-btn"
                    } bg-gradient-primary text-white p-2 custom-button padding-btn`}
                  >
                    SHOW
                  </button>
                </div>
              </div>
              {newClientList.length > 0 && (
                <div className="row shadowc bg-white px-3 my-5 ">
                  <div className="col-12">
                    <table className="table text-center ">
                      <thead>
                        <tr>
                          <th> </th>
                          <th>NAME</th>
                          <th>PAN</th>

                          <th>ADDRESS</th>

                          <th>NAV DATE</th>
                        </tr>
                      </thead>
                      <tbody>
                        {newClientList.map((el) => {
                          return (
                            <tr>
                              <td>
                                <input
                                  type="radio"
                                  value={JSON.stringify(el)}
                                  onChange={(e) =>
                                    setMergingClient(JSON.parse(e.target.value))
                                  }
                                  checked={mergingClient._id === el._id}
                                  name="newClient"
                                  id=""
                                />
                              </td>
                              <td>{el.NAME}</td>
                              <td>{el.PAN ? el.PAN : "-"} </td>
                              <td>{el.ADDRESS} </td>
                              <td>{new Date(el.DATE).toDateString()} </td>

                              <td> </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                    <div className="py-3">
                      <button
                        onClick={onMergingClient}
                        disabled={
                          !mergingClient ||
                          !mergingId ||
                          mergingId.pan != mergingClient.PAN
                        }
                        className={`${
                          (!mergingClient ||
                            !mergingId ||
                            mergingId.pan != mergingClient.PAN) &&
                          "disabled-btn"
                        } bg-gradient-primary text-white p-2 custom-button padding-btn`}
                      >
                        MERGE
                      </button>
                      <br />
                      {mergingId &&
                        mergingClient &&
                        mergingId.pan != mergingClient.PAN && (
                          <label className="alert alert-danger mt-2">
                            Different Pan Could not be merged!
                          </label>
                        )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default FolioTransCamsMapping;
