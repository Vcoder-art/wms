

function ClientListActions({actions,setAction,mergingUser,action,selectedRows,setConfirm}) {
    return <div>
        <div className="d-flex gap-2">
            <select
                className="form-control"
                onChange={(e) => setAction(e.target.value)}
            >
                <option value={""}>Actions</option>
                <option
                    disabled={selectedRows.length < 2}
                    value={actions.mergeDuplicate}
                >
                    Merge Duplicate
                </option>
                <option value={actions.disable}>Disable</option>
                <option value={actions.enable} >Enable</option>
                <option value={actions.setRelationshipManager}>Set relationship manager</option>

            </select>
            
        </div>
    </div>
}

export default ClientListActions