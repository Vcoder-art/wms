import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "../src/assets/css/style.css";
import "../src/assets/css/responsive.css";
import Wrap from "./navbar/wrap";
import Dashboard from "./pages/dashboard";
import Upload_Master_Files from "./pages/upload-master-files";
import Login from "./pages/login";
import NotFound from "./pages/not-found";

const App = () => {
  return (
    <div>
      <BrowserRouter>
        {/* <Login/> */}

        <Routes>
          <Route element={<Wrap Component={Dashboard} />} path="/" />
          <Route
            element={<Wrap Component={Upload_Master_Files} />}
            path="/upload-master-files"
          />

          <Route path="/login" element={<Login />} />
          <Route element={<Wrap Component={NotFound} />} path="*" />
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;
