import React from "react";
import { dateWithTime } from "../utils/utils";

const FileList = ({ files, type }) => {
  return (
    <div className="container ">
      {files.length > 0 && (
        <h5
          style={{
            color: "#9a55ff",
            padding: "5px",
            borderRadius: "5px",
          }}
        >
          Uploaded Files
        </h5>
      )}
      <ul style={{ listStyleType: "none" }}>
        {files.map((file, index) => (
          <li key={index}>
            {index + 1} - {file.name}
            <span style={{ color: "red" }}> {dateWithTime(file.date)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FileList;
