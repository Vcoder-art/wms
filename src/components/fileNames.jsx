import React from "react";
import { GiCrossMark } from "react-icons/gi";
import { FcCheckmark } from "react-icons/fc";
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
            <span className={file.success ? "text-success" : "text-danger"}>{index + 1} - {file.name}</span>
            <span style={{ color: "blue" }}> {dateWithTime(file.date)}</span>
            {file.success ? <FcCheckmark className="mx-2" /> : <GiCrossMark color="red" className="mx-2" />}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FileList;
