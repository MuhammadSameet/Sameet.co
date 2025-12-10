import React from 'react'
import { Link } from "react-router"
import './footer.css'


const footer = () => {
  return (
    <div>
      {/* <!-- Footer --> */}
      <footer className="text-center text-lg-start bg-body-tertiary text-muted">
        {/* <!-- Section: Social media --> */}
        <section className="d-flex justify-content-center justify-content-lg-between p-4 border-bottom">
          {/* <!-- Left --> */}
          <div className="me-5 d-none d-lg-block">
            <span>Get connected with us on social networks:</span>
          </div>
          {/* <!-- Left --> */}

          {/* <!-- Right --> */}
          <div>
            <a href="" className="me-4 text-reset">
              <i className="fab fa-facebook-f"></i>
            </a>
            <a href="" className="me-4 text-reset">
              <i className="fab fa-twitter"></i>
            </a>
            <a href="" className="me-4 text-reset">
              <i className="fab fa-google"></i>
            </a>
            <a href="" className="me-4 text-reset">
              <i className="fab fa-instagram"></i>
            </a>
            <a href="" className="me-4 text-reset">
              <i className="fab fa-linkedin"></i>
            </a>
            <a href="" className="me-4 text-reset">
              <i className="fab fa-github"></i>
            </a>
          </div>
          {/* <!-- Right --> */}
        </section>
        {/* <!-- Section: Social media --> */}

        {/* <!-- Section: Links  --> */}
        <section className="">
          <div className="container text-center text-md-start mt-5">
            {/* <!-- Grid row --> */}
            <div className="row mt-3">
              {/* <!-- Grid column --> */}
              <div className="col-md-3 col-lg-4 col-xl-3 mx-auto mb-4">
                {/* <!-- Content --> */}
                <h6 className="text-uppercase fw-bold mb-4">
                  <i className="fas fa-gem me-3"></i>Sameet.co
                </h6>
                <p>
                  Your trusted source for quality jewelry, fashion for men & women, and electronics — all in one place. Stylish, reliable, and delivered fast.
                </p>
              </div>
              {/* <!-- Grid column --> */}

              {/* <!-- Grid column --> */}
              <ul className="col-md-2 col-lg-2 col-xl-2 mx-auto mb-4" style={{ listStyle : "none" }}>
                {/* <!-- Links --> */}
                <h6 className="text-uppercase fw-bold mb-4">
                  Pages
                </h6>
                <p>
                  <li className="text-reset"><Link to="/">Home </Link></li>
                </p>
                <p>
                  <li className="text-reset"><Link to="/about">About </Link></li>
                </p>
                <p>
                  <li className="text-reset"><Link to="/collection">collection </Link></li>
                </p>
                <p>
                  <li className="text-reset"><Link to="/contact">Contact </Link></li>
                </p>
              </ul>
              {/* <!-- Grid column --> */}

              {/* <!-- Grid column --> */}
              <ul className="col-md-3 col-lg-2 col-xl-2 mx-auto mb-4" style={{ listStyle : "none" }}>
                {/* <!-- Links --> */}
                <h6 className="text-uppercase fw-bold mb-4">
                  Quick Links
                </h6>
                <p>
                  <li className="text-reset"><Link to="/signup">Sign Up </Link></li>
                </p>
                <p>
                  <li className="text-reset"><Link to="/login">Login</Link></li>
                </p>
                <p>
                  <li className="text-reset"><Link to="/addtocard">addtocard </Link></li>
                </p>
                <p>
                  <li className="text-reset">Favorite</li>
                </p>
              </ul>
              {/* <!-- Grid column --> */}

              {/* <!-- Grid column --> */}
              <ul className="col-md-4 col-lg-3 col-xl-3 mx-auto mb-md-0 mb-4" style={{ listStyle : "none" }}>
                {/* <!-- Links --> */}
                <h6 className="text-uppercase fw-bold mb-4">Address</h6>
                <p><i className="fas fa-home me-3"></i> Landhi, Karachi</p>
                <p>
                  <i className="fas fa-envelope me-3"></i>
                  Sameetinfo@gmail.com
                </p>
                <p><i className="fas fa-phone me-3"></i> +92 332 7390 124</p>
                <p><i className="fas fa-print me-3"></i> +92 313 2495 404</p>
              </ul>
              {/* <!-- Grid column --> */}
            </div>
            {/* <!-- Grid row --> */}
          </div>
        </section>
        {/* <!-- Section: Links  --> */}

        {/* <!-- Copyright --> */}
        <div className="text-center p-4" style={{ backgroundColor: "#0056b3" }}>
          © 2025 Copyright:
          <a className="text-reset fw-bold" href="https://mdbootstrap.com/">Sameet.Co</a>
        </div>
        {/* <!-- Copyright --> */}
      </footer>
      {/* <!-- Footer --> */}
    </div>
  )
}

export default footer