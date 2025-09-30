import { useState, useEffect } from "react";

const ListOfSelectedClients = (
    { selectedClients, setCampaignType, campaignType,
        frequency,
        setFrequency,
        setSelectedValue,
        selectedValue,
        selectedTime,
        setSelectedTime,
        isSelectedAll
    }) => {

    // Convert Map → Array of client objects
    const clientsArray = selectedClients ? [...selectedClients.values()] : [];

    // Dynamic second dropdown values
    const [secondDropdownOptions, setSecondDropdownOptions] = useState([]);

    useEffect(() => {
        switch (frequency) {
            case "Monthly":
            case "Quaterly":
                setSecondDropdownOptions(Array.from({ length: 28 }, (_, i) => (i + 1).toString()));
                break;
            case "Weekly":
                setSecondDropdownOptions(["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]);
                break;
            case "Daily":
            default:
                setSecondDropdownOptions([]);
                break;
        }
        setSelectedValue(""); // reset selected value when frequency changes
    }, [frequency]);

    if (clientsArray.length === 0) {
        return <p>No clients selected.</p>;
    }

    return (
        <div className="px-3 py-4">
            <div className="row align-items-end g-3">
                {/* Campaign Type Dropdown */}
                <div className="col-auto">
                    <label htmlFor="campaignType" className="form-label fw-bold">
                        Campaign Type
                    </label>
                    <select
                        id="campaignType"
                        className="form-select"
                        value={campaignType}
                        onChange={(e) => setCampaignType(e.target.value)}
                    >
                        <option value="one-time">OneTime</option>
                        <option value="recurring">Recurring</option>
                    </select>
                </div>

                {/* Show additional fields only for Recurring campaigns */}
                {campaignType === "recurring" && (
                    <>
                        {/* Frequency Dropdown */}
                        <div className="col-auto">
                            <label htmlFor="frequency" className="form-label fw-bold">
                                Frequency
                            </label>
                            <select

                                id="frequency"
                                className="form-select"
                                value={frequency}
                                onChange={(e) => setFrequency(e.target.value)}
                            >   <option value="">Select</option>
                                <option value="Monthly">Monthly</option>
                                <option value="Weekly">Weekly</option>
                                <option value="Daily">Daily</option>
                                <option value="Quaterly">Quaterly</option>
                            </select>
                        </div>

                        {/* Dynamic Second Dropdown */}
                        {secondDropdownOptions.length > 0 && (
                            <div className="col-auto">
                                <label htmlFor="dynamicValue" className="form-label fw-bold">
                                    {frequency === "Weekly" ? "Day" : "Date"}
                                </label>
                                <select
                                    id="dynamicValue"
                                    className="form-select"
                                    value={selectedValue}
                                    onChange={(e) => setSelectedValue(e.target.value)}
                                >
                                    <option value="">Select</option>
                                    {secondDropdownOptions.map((val) => (
                                        <option key={val} value={val}>
                                            {val}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        )}
                    </>
                )}

                {/* Time Input (Always show) */}
                <div className="col-auto">
                    <label htmlFor="timeInput" className="form-label fw-bold">
                        Time
                    </label>
                    <input
                        type="time"
                        id="timeInput"
                        className="form-control"
                        value={selectedTime}
                        onChange={(e) => setSelectedTime(e.target.value)}
                    />
                </div>
            </div>

            {/* Table of Selected Clients */}
            <div className="mt-4">
                <table className="table table-striped table-bordered table-hover table-sm fixed-table">
                    <thead className="table-light">
                        <tr>
                            <th>Name</th>
                            <th>Family Head</th>
                            <th>Relationship Manager</th>
                            <th>Email</th>
                            <th>PAN</th>
                            <th>Mobile</th>
                        </tr>
                    </thead>
                    <tbody>
                        {!isSelectedAll ? clientsArray.map((client, idx) => (
                            <tr key={idx}>
                                <td className="fixed-col">{client.mappedname}</td>
                                <td className="fixed-col">{client.familyhead}</td>
                                <td className="fixed-col">{client.rm}</td>
                                <td className="fixed-col">{client.email}</td>
                                <td className="fixed-col">{client.pan}</td>
                                <td className="fixed-col">{client.mobile}</td>
                            </tr>
                        )) : <tr>
                            <td colSpan={12} className="fw-bold">
                                ✅ All {selectedClients.size} clients are selected
                            </td>
                        </tr>}

                    </tbody>
                </table>
            </div>
        </div>


    );
};

export default ListOfSelectedClients;
