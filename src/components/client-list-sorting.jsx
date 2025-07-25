import React from "react";
import { FaSortUp, FaSortDown } from "react-icons/fa";

const Sorting = ({ column, currentSortColumn, currentSortOrder, onSortChange }) => {
  const isActive = column === currentSortColumn;

  const handleSort = (order) => {
    onSortChange({ column, order });
  };

  return (
    <span className="flex items-center gap-1 cursor-pointer mx-2">
      <span
        onClick={() => handleSort("asc")}
        className={isActive && currentSortOrder === "asc" ? "sort_active" : "sort_inactive"}
        style={{ cursor: "pointer" }}
        title="Sort ascending" 
      >
        <FaSortUp />
      </span>
      <span
        onClick={() => handleSort("desc")}
        className={isActive && currentSortOrder === "desc" ? "sort_active" : "sort_inactive"}
        style={{ cursor: "pointer" }}
        title="Sort descending"
     >
        <FaSortDown />
      </span>
    </span>
  );
};

export default Sorting;
