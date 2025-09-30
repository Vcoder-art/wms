
import { useRef, useState, useEffect, forwardRef, useImperativeHandle } from "react"
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { FaTimes } from "react-icons/fa"
import Select from "react-select";
import { CampaignCtrl } from "../campaign"
import { ClientListCtrl } from "../client-list/client-list"

const { headerNames, getAllClientList } = CampaignCtrl;

const EmailScheduleClientTable = forwardRef(({ isSelectAll, setIsSelectAll, showFamilyHeadsOnly, isAumExcluded, savedCampaign, onTotalChange,selectedClients,setSelectedClients }, ref) => {

    const [filters, setFilters] = useState({
        folioname: "",
        pan: "",
        rm: "",
        familyhead: "",
        userid: "",
        add1: "",
        city: "",
        pincode: "",
        mobile: "",
        email: "",
        gpan: "",
        dob: "",
        createdate: "",
        aum: "",
    });
    let [clients, setClients] = useState([]);
    let [total, setTotal] = useState(0);
    let [rmUsersOptions, setRmUsersOptions] = useState([]);
    let [selectedRm, setSelectedRm] = useState({ label: "", value: "" });
    let [applicant, setApplicant] = useState("");
    let [familyHeadOptions, setFamilyHeadOptions] = useState([]);
    let [selectedFamilyHead, setSelectedFamilyHead] = useState({
        label: "",
        value: "",
    });



    // pagination states
    const [page, setPage] = useState(1);
    const [limit, setLimit] = useState(20);
    const [loading, setLoading] = useState(false);

    const topScrollRef = useRef(null);
    const tableScrollRef = useRef(null);


    useEffect(() => {
        const handleTopScroll = () => {
            tableScrollRef.current.scrollLeft = topScrollRef.current.scrollLeft;
        };
        const handleTableScroll = () => {
            topScrollRef.current.scrollLeft = tableScrollRef.current.scrollLeft;
        };
        const topScrollEl = topScrollRef.current;
        const tableScrollEl = tableScrollRef.current;
        topScrollEl.addEventListener("scroll", handleTopScroll);
        tableScrollEl.addEventListener("scroll", handleTableScroll);
        return () => {
            topScrollEl.removeEventListener("scroll", handleTopScroll);
            tableScrollEl.removeEventListener("scroll", handleTableScroll);
        };
    }, []);


    useEffect(() => {
        CampaignCtrl.getClientList(
            page,
            setClients,
            setTotal,
            filters,
            showFamilyHeadsOnly,
            selectedFamilyHead.value,
            selectedRm.value,
            limit,
            setLoading
        );
    }, [
        page,
        limit,
        filters,
        showFamilyHeadsOnly,
        selectedFamilyHead,
        selectedRm,
    ]);


    useEffect(() => {
        ClientListCtrl.getRmUsers(setRmUsersOptions);
    }, []);

    useEffect(() => {
        if (applicant) {
            const time = setTimeout(() => {
                ClientListCtrl.getFamilyHeads(applicant, setFamilyHeadOptions);
            }, 500);
            return () => clearTimeout(time);
        }
    }, [applicant]);

    useEffect(() => {
        if (typeof onTotalChange === "function") {
            onTotalChange(total)
        }
    }, [total, onTotalChange])


    const renderFilterInput = (col) => {
        const handleReset = () => {
            setFilters((prev) => ({ ...prev, [col]: "" }));
            setPage(1); // reset pagination
        };

        if (col === "createdate") return;

        if (col === "rm") {
            return (
                <div className="d-flex align-items-center">
                    <div style={{ flex: 1 }}>
                        <Select
                            placeholder="RMs"
                            options={rmUsersOptions}
                            value={selectedRm}
                            onChange={(val) => {
                                setSelectedRm(val || { label: "", value: "" });
                                setPage(1);
                            }}
                        />
                    </div>
                    {selectedRm.value && (
                        <FaTimes
                            style={{ cursor: "pointer", marginLeft: 6, color: "red" }}
                            onClick={() => {
                                setSelectedRm({ label: "", value: "" });
                                setPage(1);
                            }}
                        />
                    )}
                </div>
            );
        }

        if (col === "familyhead") {
            return (
                <div className="d-flex align-items-center">
                    <div style={{ flex: 1 }}>
                        <Select
                            onInputChange={(e) => setApplicant(e)}
                            inputValue={applicant}
                            options={familyHeadOptions}
                            value={selectedFamilyHead}
                            onChange={(val) => {
                                setSelectedFamilyHead(val || { label: "", value: "" });
                                setPage(1);
                            }}
                        />
                    </div>
                    {selectedFamilyHead.value && (
                        <FaTimes
                            style={{ cursor: "pointer", marginLeft: 6, color: "red" }}
                            onClick={() => {
                                setSelectedFamilyHead({ label: "", value: "" });
                                setApplicant("");
                                setPage(1);
                            }}
                        />
                    )}
                </div>
            );
        }

        return (
            <div className="d-flex align-items-center">
                <input
                    type="text"
                    placeholder={`Search ${col}`}
                    className="form-control form-control-sm"
                    value={filters[col]}
                    onChange={(e) => {
                        setFilters({ ...filters, [col]: e.target.value });
                        setPage(1);
                    }}
                />
                {filters[col] && (
                    <FaTimes
                        style={{ cursor: "pointer", marginLeft: 6, color: "red" }}
                        onClick={handleReset}
                    />
                )}
            </div>
        );
    };

    const tdMaker = (col, client) => {
        let value = client[col];
        if (col === "createdate" || col === "dob") {
            value = new Date(value).toLocaleDateString("en-GB");
        }
        return <td key={col}>{value}</td>
    }

    const selectAllClients = (e) => {
        if (e.target.checked) {
            setSelectedClients(() => {
                const newMap = new Map();
                clients.forEach((client) => {
                    newMap.set(client.userid, client);
                });
                return newMap;
            });
        } else {
            setSelectedClients(new Map());
        }
    };

    const toggleClient = (client) => {
        setSelectedClients((prev) => {
            const newMap = new Map(prev); // clone the previous Map

            if (newMap.has(client.userid)) {
                newMap.delete(client.userid);
            } else {
                newMap.set(client.userid, client);
            }

            return newMap;
        });
    };


    const onSelectAll = (e) => {
        if (e.target.checked) {
            setIsSelectAll(true)
            getAllClientList({
                isAdmin: showFamilyHeadsOnly,
                aum: isAumExcluded,
                filters
            }, allSelectDataHandler);
        } else {
            setIsSelectAll(false)
            setSelectedClients(new Map());
        }
    }


    const allSelectDataHandler = (data) => {
        const newMap = new Map();
        data.forEach(client => {
            newMap.set(client.userid, client);
        })
        setSelectedClients(newMap)
    }

    // pagination calculation
    const totalPages = Math.ceil(total / limit);

    useImperativeHandle(
        ref,
        () => ({
            onSelectAll
        }),
    );

    return (<>
        {/* Scrollbar on top */}
        <div
            ref={topScrollRef}
            className="table-scrollbar-top mb-2"
            style={{
                overflowX: "auto",
                overflowY: "hidden",
                height: 16,
                backgroundColor: "#f8f9fa",
            }}
        >
            <div style={{ width: 3000, height: 1 }}></div>
        </div>

        {/* Table container */}
        <div
            ref={tableScrollRef}
            style={{ maxHeight: 400, overflowY: "auto", overflowX: "hidden" }}
        >
            <table
                className="table table-striped table-bordered table-hover table-sm"
                style={{ minWidth: 1600, tableLayout: "fixed" }}
            >
                <thead
                    className={`table-light ${isSelectAll || !savedCampaign ? "disabled-thead" : ""}`}
                    style={isSelectAll || !savedCampaign ? { pointerEvents: "none", opacity: 0.5 } : {}}
                >
                    <tr>
                        <th className="text-center" style={{ width: "30px" }}>
                            <input
                                type="checkbox"
                                checked={selectedClients.size === clients.length}
                                onChange={selectAllClients}
                            // disabled={isSelectAll} // also disable the master checkbox itself
                            />
                        </th>
                        {headerNames.map((col) => (
                            <th key={col} className="text-center" style={{ width: "180px" }}>
                                {col}
                            </th>
                        ))}
                    </tr>
                    <tr>
                        <td></td>
                        {Object.keys(filters).map((col) => (
                            <th key={col}>{renderFilterInput(col)}</th>
                        ))}
                    </tr>
                </thead>

                <tbody style={!savedCampaign ? { pointerEvents: "none", opacity: 0.5 } : {}}>
                    {isSelectAll ? (
                        <tr>
                            <td colSpan={headerNames.length + 1} className="fw-bold">
                                ✅ All {selectedClients.size} clients are selected
                            </td>
                        </tr>
                    ) : loading ? (
                        Array.from({ length: limit }).map((_, rowIdx) => (
                            <tr key={rowIdx}>
                                {Object.keys(filters).map((col, colIdx) => (
                                    <td key={colIdx}>
                                        <Skeleton height={20} />
                                    </td>
                                ))}
                            </tr>
                        ))
                    ) : clients.length ? (
                        clients.map((client, idx) => (
                            <tr key={idx}>
                                {/* ✅ checkbox column */}
                                <td className="text-center">
                                    <input
                                        type="checkbox"
                                        checked={selectedClients.has(client.userid)}
                                        onChange={() => toggleClient(client)}
                                    />
                                </td>

                                {Object.keys(filters).map((col) => tdMaker(col, client))}
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan={headerNames.length + 1} className="text-center">
                                No clients found.
                            </td>
                        </tr>
                    )}
                </tbody>


            </table>
        </div>


        {/* Pagination */}
        {!isSelectAll && <div className="d-flex justify-content-between align-items-center mt-3">
            <div>
                Showing {(page - 1) * limit + 1} to{" "}
                {Math.min(page * limit, total)} of {total} clients
            </div>

            <nav style={!savedCampaign ? { pointerEvents: "none", opacity: 0.5 } : {}}>
                <ul className="pagination pagination-sm mb-0">
                    <li className={`page-item ${page === 1 ? "disabled" : ""}`}>
                        <button className="page-link" onClick={() => setPage(1)}>
                            First
                        </button>
                    </li>
                    <li className={`page-item ${page === 1 ? "disabled" : ""}`}>
                        <button className="page-link" onClick={() => setPage(page - 1)}>
                            Prev
                        </button>
                    </li>

                    {Array.from({ length: totalPages }, (_, i) => i + 1)
                        .slice(Math.max(0, page - 3), page + 2)
                        .map((p) => (
                            <li
                                key={p}
                                className={`page-item ${p === page ? "active" : ""}`}
                            >
                                <button className="page-link" onClick={() => setPage(p)}>
                                    {p}
                                </button>
                            </li>
                        ))}

                    <li
                        className={`page-item ${page === totalPages ? "disabled" : ""}`}
                    >
                        <button className="page-link" onClick={() => setPage(page + 1)}>
                            Next
                        </button>
                    </li>
                    <li
                        className={`page-item ${page === totalPages ? "disabled" : ""}`}
                    >
                        <button className="page-link" onClick={() => setPage(totalPages)}>
                            Last
                        </button>
                    </li>
                </ul>
            </nav>

            <div className="ms-2" style={!savedCampaign ? { pointerEvents: "none", opacity: 0.5 } : {}}>
                <select
                    className="form-select form-select-sm"
                    style={{ width: "auto" }}
                    value={limit}
                    onChange={(e) => {
                        setLimit(Number(e.target.value));
                        setPage(1);
                    }}
                >
                    <option value={10}>10</option>
                    <option value={20}>20</option>
                    <option value={50}>50</option>
                    <option value={100}>100</option>
                </select>
            </div>
        </div>}


    </>)
})

export default EmailScheduleClientTable;

