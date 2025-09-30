import { useState, useRef, useEffect } from "react";
import EmailStepper from "../components/email-stepper";
import EmailScheduleClientTable from "../components/email-client-table";
import ListOfTemplates from "../components/list-of-templates";
import { useTemplates,CampaignCtrl } from "../email-scheduler";
import ListOfSelectedClients from "../components/list-of-selected-users";
import {useNavigate} from "react-router-dom"

const {saveCampaign} =CampaignCtrl;

const TableWithColumnFilters = () => {
  const [campaignName, setCampaignName] = useState("");
  const [campaignSubject, setCampaignSubject] = useState("");
  const [showFamilyHeadsOnly, setShowFamilyHeadsOnly] = useState(false);
  const [savedCampaign, setSavedCampaign] = useState(null)
  const [clientTotal, setClientTotal] = useState(0);
  const [currentStep, setCurrentStep] = useState("")
  const [selectedClients, setSelectedClients] = useState(new Map());
  const [selectedTemplate, setSelectedTemplate] = useState(null)
  const [campaignType, setCampaignType] = useState("one-time")
  const { templates } = useTemplates();

  //schedule states
  const [frequency, setFrequency] = useState("");
  const [selectedValue, setSelectedValue] = useState(""); // for dynamic second dropdown
  const [selectedTime, setSelectedTime] = useState("");
  
  const navigate = useNavigate();


  // state for track All User state
  const [isSelectAll, setIsSelectAll] = useState(false)

  // state for tract exclude aum or include aum
  const [isAumExcluded, setIsAumExcluded] = useState(false)

  const tableRef = useRef()
  const stepperRef = useRef()

  useEffect(() => {
    let data = JSON.parse(localStorage.getItem("campaign_details"));
    if (data) {
      stepperRef.current.goto(1)
      setSavedCampaign(data);
    }
  }, [])

  const handleSave = () => {
    localStorage.setItem("campaign_details", JSON.stringify(
      {
        campaignName,
        campaignSubject
      }
    ));
    stepperRef.current.goto(1)
    setSavedCampaign({
      campaignName,
      campaignSubject
    })
  };

  const actionPerform = () => {
    switch (currentStep) {
      case 0:
        handleSave();
        break;
      case 1:
        stepperRef.current.goto(2);
        break;
      case 2:
        stepperRef.current.goto(3);
        break;
      case 3:
        onSubmit();
        break;
      default: console.log("Sorry wrong step")
    }
  }

  const nextButtonValidator = () => {
    switch (currentStep) {
      case 0: return (!campaignName || !campaignSubject);
      case 1: return selectedClients.size === 0 ? true : false;
      case 2: return selectedTemplate ? false : true;
      case 3: return isStepThreeValid()
      default: return false
    }
  }



  const isStepThreeValid = () => {
    if (campaignType === "one-time") {
      return !selectedTime;
    }
    if (campaignType === "recurring") {
      if (!frequency) return true;
      if (frequency === "Daily") return !selectedTime;
      return (!selectedTime || !selectedValue);
    }
    return false;
  };


  const renderHeaderJsx = () => {
    if (currentStep === 0) {
      return <div className="row gy-2 gx-3 align-items-end">
        <div className="col-sm-4">
          <label htmlFor="campaignName" className="form-label">
            Name
          </label>
          <input
            id="campaignName"
            type="text"
            className="form-control"
            value={campaignName}
            onChange={(e) => setCampaignName(e.target.value)}
            placeholder="Enter campaign name"
          />
        </div>
        <div className="col-sm-4">
          <label htmlFor="campaignSubject" className="form-label">
            Subject
          </label>
          <input
            id="campaignSubject"
            type="text"
            className="form-control"
            value={campaignSubject}
            onChange={(e) => setCampaignSubject(e.target.value)}
            placeholder="Enter campaign subject"
          />
        </div>
      </div>
    } else if (currentStep === 1 || currentStep === 2 || currentStep === 3) {
      return <div class="mt-3">
        <div class="container mt-2">
          <div class="row">
            <div class="col-auto">
              <div class="border rounded px-2 py-1 bg-light d-flex align-items-center">

                <small class="me-3"><strong>Name: </strong>{campaignName}</small>
                <small><strong>Subject: </strong> {campaignSubject}</small>
                {/* <FaEdit onClick={resetStepper} className="mx-2 text-primary" style={{ cursor: "pointer" }} /> */}
              </div>
            </div>
          </div>
        </div>
      </div>
    }
  }

  const renderFooterJsx = () => {
    if (currentStep == 0 || currentStep == 1) {
      return <>
        <div className="row mx-1 card-cam mb-2">
          <div className="form-check mt-3 col-md-3">
            <input
              className="form-check-input"
              type="checkbox"
              id="select-all-client"
              onChange={tableRef.current?.onSelectAll}
              checked={isSelectAll}
              disabled={!savedCampaign}
            />
            <label className="form-check-label" htmlFor="select-all-client">
              Select all {clientTotal} Clients
            </label>
          </div>

          <div className="form-check form-switch mt-3 col-md-3">
            <input
              className="form-check-input"
              type="checkbox"
              id="familyHeadsOnlySwitch"
              checked={showFamilyHeadsOnly}
              disabled={isSelectAll || !savedCampaign}
              onChange={() => setShowFamilyHeadsOnly((prev) => !prev)}
            />
            <label
              className="form-check-label"
            // htmlFor="familyHeadsOnlySwitch"
            >
              {showFamilyHeadsOnly
                ? "Show Family Heads Only"
                : "Show All Clients"}
            </label>
          </div>

          <div className="form-check mt-3 col-md-3">
            <input
              className="form-check-input"
              type="checkbox"
              id="excludeZeroAum"
              checked={isAumExcluded}
              disabled={isSelectAll || !savedCampaign}
              onChange={() => setIsAumExcluded((prev) => !prev)}
            />
            <label className="form-check-label" htmlFor="excludeZeroAum">
              Exclude zero AUM clients
            </label>
          </div>
        </div>

        <EmailScheduleClientTable
          setSelectedClients={setSelectedClients}
          selectedClients={selectedClients}
          onTotalChange={setClientTotal}
          savedCampaign={savedCampaign}
          ref={tableRef}
          isSelectAll={isSelectAll}
          setIsSelectAll={setIsSelectAll}
          showFamilyHeadsOnly={showFamilyHeadsOnly}
          isAumExcluded={isAumExcluded} />
      </>
    } else if (currentStep === 2) {
      return <ListOfTemplates templates={templates} selectedTemplate={selectedTemplate} setSelectedTemplate={setSelectedTemplate} />
    } else if (currentStep === 3) {
      return <ListOfSelectedClients
        frequency={frequency}
        selectedTime={selectedTime}
        selectedValue={selectedValue}
        setFrequency={setFrequency}
        setSelectedTime={setSelectedTime}
        setSelectedValue={setSelectedValue}
        setCampaignType={setCampaignType}
        campaignType={campaignType}
        selectedClients={selectedClients}
        isSelectedAll={isSelectAll}
        />
    }
  }

  const onBackButton = () => {
    if (currentStep === 1) {
      localStorage.removeItem("campaign_details")
      setSavedCampaign(null);
      stepperRef.current.goto(0)
    } else {
      stepperRef.current.goto(currentStep - 1);
    }
  }

  const onSubmit = () => {
    const requestBody = {
      templateId: selectedTemplate,
      emailList: [...selectedClients.values()].map(el => el.email),
      campaignType,
      campaignName: savedCampaign.campaignName,
      campaignSubject: savedCampaign.campaignSubject,
      frequency,
      frequencyResult: selectedValue,
      time: selectedTime,
    }

    if (campaignType === "one-time") {
      requestBody.frequency = "";
      requestBody.frequencyResult = "";
    }

    saveCampaign(requestBody,()=>{
      navigate("/email-templates")
    })
  }


  return (
    <main className="px-3 py-5" id="main">
      <section className="mb-4">
        <div className="row">
          <div className="col-md-6"> <h3>Create Campaigns</h3></div>
          <div className="col-md-6" style={{ textAlign: "right" }}>
            <button className="btn btn-sm btn-primary" onClick={onBackButton} disabled={currentStep === 0}>
              back
            </button>
            <button className="btn btn-sm btn-primary" onClick={actionPerform} disabled={nextButtonValidator()}>
              {currentStep === 3 ? "proceed" : "next"}
            </button>
          </div>
        </div>

        {renderHeaderJsx()}


        <EmailStepper ref={stepperRef} setCurrentStep={setCurrentStep} />

        {renderFooterJsx()}
      </section>


    </main >
  );
};

export default TableWithColumnFilters;
