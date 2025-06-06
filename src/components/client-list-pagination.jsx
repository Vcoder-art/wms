import { useState } from "react"


function ClientListPagination({ total, setPage, page }) {
    const [limit] = useState(100); // items per page

    const totalPages = Math.ceil(total / limit);


    return <div
        className="pagination-controls"
        style={{ marginTop: "20px", textAlign: "center" }}
    >
        <button
            onClick={() => setPage((p) => Math.max(p - 1, 1))}
            disabled={page === 1}
        >
            Prev
        </button>

        <span style={{ margin: "0 10px" }}>
            Page {page} of {totalPages}
        </span>

        <button
            onClick={() =>
                setPage((p) => Math.min(p + 1, totalPages))
            }
            disabled={page === totalPages || total === 0}
        >
            Next
        </button>
        <span className="ms-5 bold fw-bold">
            Total - <span className="red-client">{total}</span>{" "}
            Users
        </span>
    </div>
}

export default ClientListPagination