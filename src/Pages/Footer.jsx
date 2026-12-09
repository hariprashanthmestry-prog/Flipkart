import React from "react";
import { Link } from "react-router-dom";
import payment from "../assets/footer/payment-method-69e7ec.svg";
import "./footer.css";

const Footer = () => {
  return (
    <>
      <footer>
        <div className="one">
          <p className="one-p">Get to Know Us</p>
          <ul>
            <li>
              <Link to="/contact">Contact Us</Link>
            </li>
            <li>
              <Link to="/about">About Us</Link>
            </li>
            <li>
              <Link to="/careers">Careers</Link>
            </li>
            <li>
              <Link to="/stories">Flipkart Stories</Link>
            </li>
            <li>
              <Link to="/press">Press</Link>
            </li>
            <li>
              <Link to="/corporate-info">Corporate Information</Link>
            </li>
          </ul>
        </div>
        <div className="two">
          <p className="two-p">Group Companies</p>

          <ul>
            <li>
              <Link to="/myantra">Myantra</Link>
            </li>
            <li>
              <Link to="/cleartrip">Cleartrip</Link>
            </li>
            <li>
              <Link to="/shopsy">Shopsy</Link>
            </li>
          </ul>
        </div>
        <div className="three">
          <p className="three-p">Help</p>
          <ul>
            <li>
              <Link to="/payments">Payments</Link>
            </li>
            <li>
              <Link to="/shipping">Shipping</Link>
            </li>
            <li>
              <Link to="/Customer-Care">Cancellation & Returns</Link>
            </li>
            <li>
              <Link to="/Customer-Care">Customer Care</Link>
            </li>
            <li>
              <Link to="/faqs">FAQs</Link>
            </li>
          </ul>
        </div>
        <div className="four">
          <p className="four-p">Consumer Policy</p>
          <ul>
            <li>
              <Link to="/Cancellation">Cancellation & Returns</Link>
            </li>
            <li>
              <Link to="/terms-conditions">Terms & Conditions</Link>
            </li>
            <li>
              <Link to="/security">Security</Link>
            </li>
            <li>
              <Link to="/privacy-policy">Privacy Policy</Link>
            </li>
            <li>
              <Link to="/site-map">Site Map</Link>
            </li>
            <li>
              <Link to="/food-license">FSSAI Food License</Link>
            </li>
          </ul>
        </div>
        <div className="hr"></div>
        <div className="five">
          <p className="five-p">Register Office & Social</p>

          <span className="footer-text">
            Flipkart Internet Private Limited, Buildings Alyssa, Begonia & Clove
            Embassy Tech Village, Outer Ring Road, Devarabeesanahalli Village,
            Bengaluru, 560103, Karnataka, India
          </span>
          <span className="social-icons">
            <ul>
              <li>
                <Link to="/facebook">
                  <i class="bi bi-facebook"></i>
                </Link>
              </li>
              <li>
                <Link to="/twitter">
                  <i class="bi bi-twitter-x"></i>
                </Link>
              </li>
              <li>
                <Link to="/instagram">
                  <i class="bi bi-instagram"></i>
                </Link>
              </li>
              <li>
                <Link to="/youtube">
                  <i class="bi bi-youtube"></i>
                </Link>
              </li>
            </ul>
          </span>
        </div>
      </footer>
      <hr />
      <div className="lower-footer">
        <p className="lower-footer-one">Become a Seller</p>
        <p className="lower-footer-two">Advertise</p>
        <p className="lower-footer-three">Gift Cards</p>
        <p className="lower-footer-four">Help Center</p>
        <p className="lower-footer-five">&copy; 2023 Flipkart. All rights reserved.</p>
        <p className="lower-footer-six">
          <img src={payment} alt="Payment Methods" />
        </p>
      </div>
    </>
  );
};

export default Footer;
