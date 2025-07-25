

function ClientListActions({actions,setAction,selectedRows,setMergingUser,action}) {
    return <div>
        <div className="d-flex gap-2">
            <select
                className="form-control"
                onChange={(e) => {
                    if(e.target.value === actions.mergeDuplicate){
                        setMergingUser("")
                    }
                    setAction(e.target.value)
                }}
                // disabled={action}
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
                <option value={actions.setRelationshipManager}>Set Relationship Manager</option>
                <option value={actions.setFamilyHead}>Set Family Head</option> 
            </select>
            
        </div>
    </div>
}

export default ClientListActions