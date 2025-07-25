import { useEffect, useState, forwardRef, useImperativeHandle } from "react";
import Select from "react-select";
import { ClientListCtrl } from "../client-list/client-list"

const { getFamilyHeads } = ClientListCtrl;

const ClientListTableHeader = forwardRef(({ action, selectAll, handleSelectAll, selected, filters, handleSearchChange, enterHandler, resetUsers,  familyHeadSearchHandler,rmList ,rmSearchHandler}, ref) => {

    //dropdown related state
    const [familyHeads, setFamilyHeads] = useState([]);
    const [applicant, setApplicant] = useState("");
    const [selectedFamilyHead, setSelectedFamilyHead] = useState("");

    //rm dropdown related state
    const [rmSearch,setRMSearch] = useState("");
    const [selectedRm,setSelectedRm] = useState("")

    //true means => asc. false means => dec
    const [sortConfig,setSortConfig] = useState({
        direction:"asc",
        isActive:false,
    })

    useImperativeHandle(ref, () => ({
        clearFamilyHeadDropdown: () => {
            setFamilyHeads([]);
            setApplicant("");
            setSelectedFamilyHead("")
        },
        clearRmDropdown:()=>{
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
        familyHeadSearchHandler(e.value)
    }

    let rmChangeHandler = (e) => {
        setSelectedRm(e);
        // resetFilters();
        rmSearchHandler(e.value)
    }

    let onSort= ()=> {
         setSortConfig({...sortConfig,isActive:true})   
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
                    <button onClick={onSort}>
                        {sortConfig.isActive  ? (sortConfig.direction === 'asc' ? ' 🔼' : ' 🔽') : '  ↕'}
                    </button>

                </th>
            ) : null}
        </tr>
    </thead>


})




export default ClientListTableHeader