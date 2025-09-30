import React, { forwardRef, useEffect, useImperativeHandle, useState } from "react";

const CompactStepper = forwardRef(({ setCurrentStep }, ref) => {
  const [step, setStep] = useState(0);

  const steps = [
    { id: 1, label: "Users" },
    { id: 2, label: "Report" },
    { id: 3, label: "Schedule" },
  ];

  useEffect(() => {
    if (typeof setCurrentStep === "function") {
      setCurrentStep(step)
    }
  }, [step,setCurrentStep]);

  useImperativeHandle(ref, () => ({ goto: (id) => setStep(id) }))

  return (
    <div className="compact-stepper-container mt-3">
      <div className="compact-stepper d-flex align-items-center">
        {steps.map((s, idx) => (
          <React.Fragment key={s.id}>
            <div className="step text-center">
              <span
                type="button"
                className={`step-btn ${step === s.id ? "active" : step > s.id ? "completed" : ""
                  }`}
              >
                {s.id}
              </span>
              <div className="step-label">{s.label}</div>
            </div>

            {idx < steps.length - 1 && (
              <div className="connector flex-grow-1 px-2">
                <div className={`bar ${step > s.id ? "filled" : ""}`} />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>

      {/* <div className="d-flex justify-content-center gap-2 mt-2">
        <button
          className="btn btn-sm btn-outline-secondary"
          onClick={() => goTo(Math.max(1, step - 1))}
          disabled={step === 1}
        >
          Back
        </button>
        <button
          className="btn btn-sm btn-primary"
          onClick={() => goTo(Math.min(steps.length, step + 1))}
          disabled={step === steps.length}
        >
          Next
        </button>
      </div> */}
    </div>
  );
})

export default CompactStepper;
