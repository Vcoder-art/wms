import React from "react";
import DataNotFoundImage from "../assets/img/data-not-found.jpg";

const DataNotFound = () => {
  return (
    <div className="d-flex flex-column align-items-center justify-content-center vh-100 text-center">
      <img
        src={DataNotFoundImage}
        alt="Data Not Found"
        className="mb-4"
        width={200}
        height={200}
      />
      <h1 className="display-4 text-danger">Data Not Found</h1>
      <p className="lead">We couldn't find the data you're looking for.</p>
    </div>
  );
};

export default DataNotFound;
