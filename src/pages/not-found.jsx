import notFound from "../assets/img/not-found.jpg"

function NotFound() {

  return (
    <>
      <main id="main">
        <div className="content-wrapper">
          <div className="container-fluid">
            <img src={notFound} style={{ textAlign: "center" }} />
          </div>
        </div>
        </main>
    </>)
}

export default NotFound;
