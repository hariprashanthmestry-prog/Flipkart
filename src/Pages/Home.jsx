import React from "react";
import { Link } from "react-router-dom";
import { useState } from "react";
import downArrowLogin from "../assets/down-arrow-login.png";
import "./Home.css";

const Home = () => {
  const [isLoginDropdownOpen, setIsLoginDropdownOpen] = useState(false);

  const toggleLoginDropdown = () => {
    setIsLoginDropdownOpen(!isLoginDropdownOpen);
  };

  return (
    <>
      <div className="upper-nav">
        <div className="upper-nav-left">
          <Link to="/">
            <div className="nav-card">🛒Flipkart</div>
          </Link>
          <Link to="/travel">
            <div className="nav-card">✈️Travel</div>
          </Link>
        </div>
      </div>

      <div className="middle-nav">
        <div className="search">
          <input
            type="text"
            placeholder="Search for products, brands and more"
          />
        </div>

        <div className="login">
          <button
            type="button"
            className="login-dropdown"
            onClick={toggleLoginDropdown}
            aria-expanded={isLoginDropdownOpen}
          >
            Want to see more
            <img
              className={
                isLoginDropdownOpen
                  ? "login-arrow login-arrow-open"
                  : "login-arrow"
              }
              src={downArrowLogin}
              alt=""
            />
          </button>
          {isLoginDropdownOpen && (
            <ul className="login-menu">
              <li>
                New Customer ?{" "}
                <Link
                  to="/signup"
                  style={{ textDecoration: "underline", color: "blue" }}
                >
                  Sign up
                </Link>
              </li>
              <li>
                <Link to="/login">Login</Link>
              </li>
              <li>
                <Link to="/profile">My profile</Link>
              </li>
              <li>
                <Link to="/plus">Flipkart Plus</Link>
              </li>
              <li>
                <Link to="/orders">Orders</Link>
              </li>
              <li>
                <Link to="/wishlist">Wishlist</Link>
              </li>
              <li>
                <Link to="/seller">Become a seller</Link>
              </li>
              <li>
                <Link to="/rewards">Rewards</Link>
              </li>
              <li>
                <Link to="/gift-cards">Gift Cards</Link>
              </li>
              <li>
                <Link to="/notifications">Notifications Preferences</Link>
              </li>
              <li>
                <Link to="/customer-care">24/7 Customer Care</Link>
              </li>
            </ul>
          )}
          <div className="cart">
            <Link to="/cart">
              <i class="bi bi-cart2"></i>
            </Link>
          </div>
        </div>
      </div>
      <hr />
      <div className="lower-nav">
        <ul className="lo-nav">
          <Link>
            <li>
              <i className="bi bi-bag"></i>
              <p>For You</p>
            </li>
          </Link>

          <Link>
            <li>
              <i class="bi bi-anthropic"></i>
              <p>Fashion</p>
            </li>
          </Link>
          <Link>
            <li>
              <i class="bi bi-phone"></i>
              <p>Mobiles</p>
            </li>
          </Link>
          <Link>
            <li>
              <i class="bi bi-laptop"></i>
              <p>Laptops</p>
            </li>
          </Link>
          <Link>
            <li>
              💄
              <p>Beauty</p>
            </li>
          </Link>
          <Link>
            <li>
              <i class="bi bi-lamp"></i>
              <p>Home</p>
            </li>
          </Link>
          <Link>
            <li>
              <i class="bi bi-tv"></i>
              <p>Appliances</p>
            </li>
          </Link>
          <Link>
            <li>
              🧸
              <p>Toys</p>
            </li>
          </Link>
          <Link>
            <li>
              <i class="bi bi-fork-knife"></i>
              <p>Food and Others</p>
            </li>
          </Link>
          <Link>
            <li>
              🪖
              <p>Auto and Acc</p>
            </li>
          </Link>
          <Link>
            <li>
              🏏
              <p>Sports</p>
            </li>
          </Link>
          <Link>
            <li>
              🪑
              <p>Furniture</p>
            </li>
          </Link>
          <Link>
            <li>
              📕
              <p>Books</p>
            </li>
          </Link>
        </ul>
      </div>
      
      
    </>
  );
};

export default Home;
