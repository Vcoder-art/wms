import { React, useEffect, useState } from "react";
import { BiDetail } from "react-icons/bi";
import { AumListing } from "../aum-upload-folios";
import {Http} from "../http"

const Aum_Listing = () => {
  const [aumList, setAumList] = useState([]);
  const [selectedAMCs, setSelectedAMCs] = useState([]);

  //schemes related states
  const [schemes, setSchemes] = useState([]);
  const [selectedSchemes, setSelectedSchemes] = useState([]);

  useEffect(() => {
    AumListing.getAumList(setAumList);
  }, []);

  const handleAmcCheck = (e) => {
    const value = +e.target.value;
    const index = selectedAMCs.indexOf(value);
    index === -1 ? selectedAMCs.push(value) : selectedAMCs.splice(index, 1);
    setSelectedAMCs([...selectedAMCs]);
    console.log(selectedAMCs);
  };

  const selectAllAmc = (e) => {
    if (e.target.checked) {
      selectedAMCs.splice(0, selectedAMCs.length);
      aumList.forEach((el) => {
        selectedAMCs.push(el.AMC);
      });
      setSelectedAMCs([...selectedAMCs]);
    } else {
      selectedAMCs.splice(0, selectedAMCs.length);
      setSelectedAMCs([...selectedAMCs]);
    }
  };

  const getSchemes = () => {
    setSelectedSchemes([]);
    AumListing.getAumSchemes(selectedAMCs, schemesSetterAndAllCheck);
  };

  const schemesSetterAndAllCheck = (list) => {
    setSchemes(list);
    selectedSchemes.splice(0, selectedSchemes.length);
    list.forEach((el) => {
      selectedSchemes.push(el.PRODUCTCODE);
    });
    setSelectedSchemes([...selectedSchemes]);
    Http.loader(false)
  };

  const handleSchemeChange = (e) => {
    const { value } = e.target;
    const index = selectedSchemes.indexOf(value);
    index === -1
      ? selectedSchemes.push(value)
      : selectedSchemes.splice(index, 1);
    setSelectedSchemes([...selectedSchemes]);
  };

  const selectAllSchemes = (e) => {
    if (e.target.checked) {
      selectedSchemes.splice(0, selectedSchemes.length);
      schemes.forEach((el) => {
        selectedSchemes.push(el.PRODUCTCODE);
      });
      setSelectedSchemes([...selectedSchemes]);
    } else {
      selectedSchemes.splice(0, selectedSchemes.length);
      setSelectedSchemes([...selectedSchemes]);
    }
  };

  const onCalculate = () => {
    sessionStorage.setItem("schemesCodes", JSON.stringify(selectedSchemes));
    window.open("/reconciliation-listing", "_blank");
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
                          <BiDetail size="20" />
                        </span>
                      </span>
                      Aum Listing
                    </h3>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-3 shadow-search aum-listing ">
              <table className="table table-striped table-bordered">
                <tr className="grand-total-bg sticky-aum">
                  <th>
                    <input
                      type="Checkbox"
                      onChange={selectAllAmc}
                      checked={aumList.length == selectedAMCs.length}
                      className="form-check-input ms-2"
                    />
                  </th>
                  <th>
                    <span className="ps-2">AMC</span>
                  </th>
                </tr>

                {aumList.map((amc) => (
                  <tr key={amc.AMC}>
                    <td>
                      <input
                        type="Checkbox"
                        className="form-check-input ms-2"
                        value={amc.AMC}
                        onChange={handleAmcCheck}
                        checked={selectedAMCs.includes(amc.AMC)}
                      />
                    </td>
                    <td>
                      <p>{amc.AMC_SHORTNAME}</p>
                    </td>
                  </tr>
                ))}
              </table>

              <div className="col-12 col-md-3 offset-md-9 align-self-center mt-4 sticky-bottom">
                <button
                  onClick={getSchemes}
                  disabled={selectedAMCs.length === 0}
                  className="bg-gradient-primary text-white p-2 custom-button padding-btn "
                >
                  Get Scheme
                </button>
              </div>
            </div>

            {schemes.length > 0 && (
              <div className="aum-listing bg-white p-3 shadow-search my-5">
                <table className="table table-striped table-bordered">
                  <tr className="grand-total-bg sticky-aum">
                    <th>
                      <input
                        onChange={selectAllSchemes}
                        checked={schemes.length === selectedSchemes.length}
                        type="Checkbox"
                        className="form-check-input ms-2"
                      />
                    </th>
                    <th>
                      <span className="ps-2">Scheme</span>
                    </th>
                  </tr>
                  {schemes.map((scheme) => (
                    <tr key={scheme.PRODUCTCODE}>
                      <td>
                        <input
                          type="Checkbox"
                          className="form-check-input ms-2"
                          onChange={handleSchemeChange}
                          value={scheme.PRODUCTCODE}
                          checked={selectedSchemes.includes(scheme.PRODUCTCODE)}
                        />
                      </td>
                      <td>
                        <p>{scheme.SCHEMENAME}</p>
                      </td>
                    </tr>
                  ))}
                </table>
                <div className="col-12 col-md-3 offset-md-9 align-self-center mt-4 sticky-bottom">
                  <button
                    onClick={onCalculate}
                    disabled={selectedSchemes.length === 0}
                    className="bg-gradient-primary text-white p-2 custom-button padding-btn "
                  >
                    Calculate
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </>
  );
};
export default Aum_Listing;
