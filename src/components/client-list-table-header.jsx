
function ClientListTableHeader({ action, selectAll, handleSelectAll, selected, filters, handleSearchChange, enterHandler, resetUsers }) {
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
                <th className="position-relative">
                    RM
                    <input
                        type="text"
                        className="form-control form-control-sm"
                        placeholder="Search RM"
                        value={filters.rm}
                        onChange={(e) =>
                            handleSearchChange("rm", e.target.value)
                        }
                        onKeyDown={(e) => enterHandler(e, "rm")}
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

            {selected.includes("familyHead") ? (
                <th className="position-relative">
                    Family Head
                    <input
                        type="text"
                        className="form-control form-control-sm"
                        placeholder="Search FamilyHead"
                        value={filters.familyHead}
                        onChange={(e) =>
                            handleSearchChange(
                                "familyHead",
                                e.target.value
                            )
                        }
                        onKeyDown={(e) =>
                            enterHandler(e, "familyHead")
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
        </tr>
    </thead>
}

export default ClientListTableHeader