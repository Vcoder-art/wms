import { useEffect, useState, forwardRef, useImperativeHandle } from "react";
import Select from "react-select";
import { ClientListCtrl } from "../client-list/client-list"
import SortingIcon from "../components/client-list-sorting"

const { getFamilyHeads } = ClientListCtrl;

const ClientListTableHeader = forwardRef(({ action, selectAll, handleSelectAll, selected, filters, handleSearchChange, enterHandler, resetUsers, familyHeadSearchHandler, rmList, rmSearchHandler,handleSortChange,sortConfig }, ref) => {

    //dropdown related state
    const [familyHeads, setFamilyHeads] = useState([]);
    const [applicant, setApplicant] = useState("");
    const [selectedFamilyHead, setSelectedFamilyHead] = useState("");

    //rm dropdown related state
    const [rmSearch, setRMSearch] = useState("");
    const [selectedRm, setSelectedRm] = useState("")


    useImperativeHandle(ref, () => ({
        clearFamilyHeadDropdown: () => {
            setFamilyHeads([]);
            setApplicant("");
            setSelectedFamilyHead("")
        },
        clearRmDropdown: () => {
            setRMSearch("");
            setSelectedRm("")
        }
    }))



    useEffect(() => {
        if (applicant) {
            const time = setTimeout(() => {
                //api call and set setNameOrPanList
                getFamilyHeads(applicant, setFamilyHeads);
            }, 500);
            return () => clearTimeout(time);
        }
    }, [applicant]);


    let clientChangeHandler = (e) => {
        setSelectedFamilyHead(e)
        // resetFilters()
        familyHeadSearchHandler(e.label)
    }

    let rmChangeHandler = (e) => {
        setSelectedRm(e);
        // resetFilters();
        rmSearchHandler(e.value)
    }

 

    return <thead className="set-cl-sticky">
        <tr className="tr_head_sticky">
            <th>
                <input
                    disabled={action != ""}
                    type="checkbox"
                    className="form-check-input"
                    checked={selectAll}
                    onChange={handleSelectAll}
                />
            </th>
            <th>S.No</th>

            {selected.includes("folioname") ? (
                <th className="position-relative">

                    Folioname
                    <SortingIcon
                        column="folioname"
                        currentSortColumn={sortConfig.column}
                        currentSortOrder={sortConfig.order}
                        onSortChange={handleSortChange}
                    />


                    <input
                        type="text"
                        className="form-control form-control-sm"
                        placeholder="Search Name"
                        value={filters.folioname}
                        onChange={(e) =>
                            handleSearchChange(
                                "folioname",
                                e.target.value
                            )
                        }
                        onKeyDown={(e) =>
                            enterHandler(e, "folioname")
                        }

                        disabled={action}
                    />


                    <div
                        className="icon_absoluteset"
                        onClick={resetUsers}
                    >
                        <b>X</b>
                    </div>


                </th>

            ) : null}

            {selected.includes("pan") ? (
                <th className="position-relative">
                    PAN

                    <SortingIcon
                        column="pan"
                        currentSortColumn={sortConfig.column}
                        currentSortOrder={sortConfig.order}
                        onSortChange={handleSortChange}
                    />
                    <input
                        type="text"
                        className="form-control form-control-sm"
                        placeholder="Search Pan"
                        value={filters.pan}
                        onChange={(e) =>
                            handleSearchChange("pan", e.target.value)
                        }
                        onKeyDown={(e) => enterHandler(e, "pan")}
                        disabled={action}
                    />
                    <div
                        className="icon_absoluteset"
                        onClick={resetUsers}
                    >
                        <b>X</b>
                    </div>
                </th>
            ) : null}

            {selected.includes("rm") ? (
                <th className="position-relative" style={{ width: "200px" }}>
                    RM
                    <SortingIcon
                        column="rm"
                        currentSortColumn={sortConfig.column}
                        currentSortOrder={sortConfig.order}
                        onSortChange={handleSortChange}
                    />
                    <Select
                        onInputChange={(e) => setRMSearch(e)}
                        inputValue={rmSearch}
                        options={rmList}
                        value={selectedRm}
                        onChange={rmChangeHandler}
                        isDisabled={action}
                    />
                    <div
                        className="icon_absoluteset"
                        onClick={resetUsers}
                    >
                        <b>X</b>
                    </div>
                </th>
            ) : null}

            {selected.includes("familyHead") ? (
                <th className="position-relative" style={{ width: "200px" }}>
                    Family Head
                    <SortingIcon
                        column="familyHead"
                        currentSortColumn={sortConfig.column}
                        currentSortOrder={sortConfig.order}
                        onSortChange={handleSortChange}
                    />
                    <Select
                        // isDisabled={!Boolean(rm)}
                        onInputChange={(e) => setApplicant(e)}
                        inputValue={applicant}
                        options={familyHeads}
                        value={selectedFamilyHead}
                        onChange={clientChangeHandler}
                        isDisabled={action}
                    />
                    <div
                        className="icon_absoluteset"
                        onClick={resetUsers}
                    >
                        <b>X</b>
                    </div>
                </th>
            ) : null}

            {selected.includes("userid") ? (
                <th className="position-relative">
                    USERID

                    <SortingIcon
                        column="userid"
                        currentSortColumn={sortConfig.column}
                        currentSortOrder={sortConfig.order}
                        onSortChange={handleSortChange}
                    />
                    <input
                        type="text"
                        className="form-control form-control-sm"
                        placeholder="Search UserId"
                        value={filters.userid}
                        onChange={(e) =>
                            handleSearchChange(
                                "userid",
                                e.target.value
                            )
                        }
                        onKeyDown={(e) => enterHandler(e, "userid")}
                        disabled={action}
                    />
                    <div
                        className="icon_absoluteset"
                        onClick={resetUsers}
                    >
                        <b>X</b>
                    </div>
                </th>
            ) : null}

            {selected.includes("add1") ? (
                <th className="position-relative">
                    ADD1

                    <SortingIcon
                        column="add1"
                        currentSortColumn={sortConfig.column}
                        currentSortOrder={sortConfig.order}
                        onSortChange={handleSortChange}
                    />
                    <input
                        type="text"
                        className="form-control form-control-sm"
                        placeholder="Search Address"
                        value={filters.address}
                        onChange={(e) =>
                            handleSearchChange(
                                "address",
                                e.target.value
                            )
                        }
                        onKeyDown={(e) =>
                            enterHandler(e, "address")
                        }
                        disabled={action}
                    />
                    <div
                        className="icon_absoluteset"
                        onClick={resetUsers}
                    >
                        <b>X</b>
                    </div>
                </th>
            ) : null}

            {selected.includes("gpan") ? (
                <th className="position-relative">
                    GPAN

                    <SortingIcon
                        column="gpan"
                        currentSortColumn={sortConfig.column}
                        currentSortOrder={sortConfig.order}
                        onSortChange={handleSortChange}
                    />

                    <input
                        type="text"
                        className="form-control form-control-sm"
                        placeholder="Search GPAN"
                        value={filters.gpan}
                        onChange={(e) =>
                            handleSearchChange("gpan", e.target.value)
                        }
                        onKeyDown={(e) => enterHandler(e, "gpan")}
                        disabled={action}
                    />
                    <div
                        className="icon_absoluteset"
                        onClick={resetUsers}
                    >
                        <b>X</b>
                    </div>
                </th>
            ) : null}


            {selected.includes("createdate") ? (
                <th className="position-relative">
                    Date
                    <SortingIcon
                        column="createdate"
                        currentSortColumn={sortConfig.column}
                        currentSortOrder={sortConfig.order}
                        onSortChange={handleSortChange}
                    />

                </th>
            ) : null}
        </tr>
    </thead>


})




export default ClientListTableHeader