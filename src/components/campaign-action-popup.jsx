import { useEffect,useRef,useState } from "react";
import { HiDotsVertical } from "react-icons/hi";
import {CampaignCtrl} from "../email-scheduler"

const {deleteCampaign} = CampaignCtrl;

function ActionPopup({ fetchCampaignList,id}) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="position-relative d-inline-block" ref={menuRef}>
         <HiDotsVertical size={20} style={{cursor:"pointer"}}  onClick={() => setOpen((prev) => !prev)} />
      {open && (
        <div
          className="shadow-sm border rounded bg-white position-absolute"
          style={{
            top: "100%",
            right: 0,
            minWidth: "130px",
            zIndex: 10,
            fontSize: "0.85rem",
          }}
        >
          <button
            className="dropdown-item py-2 px-3 text-start w-100"
            onClick={() => {
              setOpen(false);
            }}
          >
            ✏️ Edit
          </button>
          <button
            className="dropdown-item py-2 px-3 text-start w-100"
            onClick={() => {
              setOpen(false);
            }}
          >
            ⏸️ Pause
          </button>
          <button
            className="dropdown-item py-2 px-3 text-start w-100 text-danger"
            onClick={() => {
              deleteCampaign(fetchCampaignList,id)
              setOpen(false);
            }}
          >
            🗑️ Delete
          </button>
        </div>
      )}
    </div>
  );
}
export default ActionPopup