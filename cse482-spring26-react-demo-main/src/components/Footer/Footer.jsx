import React from "react";

const Footer = () => {
  return <div>
    <footer className="py-5 my-5 border-top">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-md-4 d-flex align-items-center">
            <span className="mb-3 mb-md-0 text-muted">© 2026 Your Company, Inc</span>
          </div>

          <ul className="nav col-md-4 justify-content-end list-unstyled d-flex">
            <li className="ms-3">
              <a className="text-muted" href="#"><i className="bi bi-twitter"></i></a>
            </li>
            <li className="ms-3">
              <a className="text-muted" href="#"><i className="bi bi-instagram"></i></a>
            </li>
            <li className="ms-3">
              <a className="text-muted" href="#"><i className="bi bi-facebook"></i></a>
            </li>
          </ul>

          <ul className="nav col-md-4 justify-content-end">
            <li className="nav-item"><a href="#" className="nav-link px-2 text-muted">Home</a></li>
            <li className="nav-item"><a href="#" className="nav-link px-2 text-muted">Features</a></li>
            <li className="nav-item"><a href="#" className="nav-link px-2 text-muted">Pricing</a></li>
            <li className="nav-item"><a href="#" className="nav-link px-2 text-muted">FAQs</a></li>
            <li className="nav-item"><a href="#" className="nav-link px-2 text-muted">About</a></li>
          </ul>
        </div>
      </div>
    </footer>
  </div>;
};

export default Footer;
