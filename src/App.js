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
import Foliocamsmapping from "./pages/foliocamsmapping";
import Foliokarvymapping from "./pages/foliokarvymapping";
import Upload_Master_Files_Trans from "./pages/upload-master-trans";
import {Toaster} from "react-hot-toast"

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Toaster/>
        <Routes>
          <Route element={<Wrap Component={Dashboard} />} path="/" />
          <Route
            element={<Wrap Component={Upload_Master_Files} />}
            path="/upload-master-files"
          />
          <Route
            element={<Wrap Component={Foliocamsmapping} />}
            path="/foliocamsmapping"
          />
          <Route
            element={<Wrap Component={Foliokarvymapping} />}
            path="/foliokarvymapping"
          />

          <Route path="/login" element={<Login />} />
          <Route
            path="/upload-master-files-trans"
            element={<Wrap Component={Upload_Master_Files_Trans} />}
          />
          <Route path="*" element={<Wrap Component={NotFound} />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;
