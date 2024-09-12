import React, { useState } from "react";
import { FaBell } from "react-icons/fa";
import axios from "axios";
import toast from "react-hot-toast";
import AreYouSure from "../components/are-you-sure";

const Notification = () => {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [show,setShow] = useState(false)
  const [loading,setLoading] = useState(false)

  const handleSubmit = (result) => {
    if(result){      
      setLoading(true)
      axios.post("https://notifications.bfccapital.com/api/notification/post-notification",{title,body}).then(res=>{
        toast.success("Notification send successfully.")
        setLoading(false)
      }).catch(err=>{
        toast.error("Failed to send notification.")
        setLoading(false)
      })
    }
  };


  const openPopup = (e) => {
    e.preventDefault()
    if(!title?.trim() || !body?.trim()){
      return toast.error("All fields are required");
    }
    setShow(true)
  }

  return (
    <>
    <AreYouSure show={show} setShow={setShow} callBack={handleSubmit} message={"Are you sure!"} />
      <div id="main" className="main">
        <div className="pagetitle">
          <nav>
            <ol className="breadcrumb p-2 rounded-2">
              <li className="breadcrumb-item">
                <a href="/">
                  <FaBell className="home-icon" /> Dashboard
                </a>
              </li>
              <li className="breadcrumb-item active">Notification</li>
            </ol>
          </nav>
        </div>
        <div className="container my-5">
          <div className="center">
            <div className="row justify-content-center">
              <div className="col-md-6 shadow bg-white p-4 my-5 rounded">
                <form className="fancy-form" onSubmit={openPopup}>
                  <div className="form-group">
                    <label htmlFor="title" className="form-label">
                      Title
                    </label>
                    <input
                      className="form-control"
                      type="text"
                      id="title"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-group mt-3">
                    <label htmlFor="body" className="form-label">
                      Body
                    </label>
                    <textarea
                      id="body"
                      value={body}
                      onChange={(e) => setBody(e.target.value)}
                      required
                      className="form-control"
                    ></textarea>
                  </div>
                  <button disabled={loading} type="submit" className="btn btn-primary mt-3" >
                    Submit
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Notification;
