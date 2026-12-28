import { Link } from "react-router-dom";
import { useRef, useState } from "react";
import downArrowLogin from "../assets/down-arrow-login.png";
import carousel1 from "../assets/Carousel 1.webp";
import carousel2 from "../assets/Carousel 2.webp";
import carousel3 from "../assets/Carousel 3.webp";
import carousel4 from "../assets/Carousel 4.webp";
import carousel5 from "../assets/Carousel 5.webp";
import "./nav.css";
const Nav = ({ showCarousel = true }) => {
  const [isLoginDropdownOpen, setIsLoginDropdownOpen] = useState(false);
  const carouselTrackRef = useRef(null);

  const toggleLoginDropdown = () => {
    setIsLoginDropdownOpen(!isLoginDropdownOpen);
  };

  const scrollCarousel = (direction) => {
    const track = carouselTrackRef.current;
    if (!track) return;

    const maxScroll = track.scrollWidth - track.clientWidth;
    const currentScroll = track.scrollLeft;
    const atStart = currentScroll <= 1;
    const atEnd = currentScroll >= maxScroll - 1;
    const targetScroll =
      direction === "next"
        ? atEnd
          ? 0
          : Math.min(currentScroll + track.clientWidth, maxScroll)
        : atStart
          ? maxScroll
          : Math.max(currentScroll - track.clientWidth, 0);

    track.scrollTo({ left: targetScroll, behavior: "smooth" });
  };

  const imgUrls = [carousel1, carousel2, carousel3, carousel4, carousel5];

  return (
    <>
      <div className="upper-nav">
        <div className="upper-nav-left">
          <Link to="/">
            <div className="nav-card">
              <span id="cart">🛒</span>
              <span>Flipkart</span>
            </div>
          </Link>
          <Link to="/travel">
            <div className="nav-card">
              <span id="travel">✈️</span>Travel
            </div>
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
          <Link to="/">
            <li>
              <i className="bi bi-bag"></i>
              <p>For You</p>
            </li>
          </Link>

          <Link to="/fashion">
            <li>
              <i class="bi bi-anthropic"></i>
              <p>Fashion</p>
            </li>
          </Link>
          <Link to="/">
            <li>
              <i class="bi bi-phone"></i>
              <p>Mobiles</p>
            </li>
          </Link>
          <Link to="/">
            <li>
              <i class="bi bi-laptop"></i>
              <p>Laptops</p>
            </li>
          </Link>
          <Link to="/">
            <li>
              💄
              <p>Beauty</p>
            </li>
          </Link>
          <Link to="/">
            <li>
              <i class="bi bi-lamp"></i>
              <p>Home</p>
            </li>
          </Link>
          <Link to="/">
            <li>
              <i class="bi bi-tv"></i>
              <p>Appliances</p>
            </li>
          </Link>
          <Link to="/">
            <li>
              🧸
              <p>Toys</p>
            </li>
          </Link>
          <Link to="/">
            <li>
              <i class="bi bi-fork-knife"></i>
              <p>Food and Others</p>
            </li>
          </Link>
          <Link to="/">
            <li>
              🪖
              <p>Auto and Acc</p>
            </li>
          </Link>
          <Link to="/">
            <li>
              🏏
              <p>Sports</p>
            </li>
          </Link>
          <Link to="/">
            <li>
              🪑
              <p>Furniture</p>
            </li>
          </Link>
          <Link to="/">
            <li>
              📕
              <p>Books</p>
            </li>
          </Link>
        </ul>
      </div>

      {showCarousel && (
        <div className="carousel">
          <div className="inner-carousel">
            <div className="carousel-track" ref={carouselTrackRef}>
              {imgUrls.map((imgUrl, index) => (
                <div className="carousel-item" key={imgUrl}>
                  <img src={imgUrl} alt={`Carousel ${index + 1}`} />
                </div>
              ))}
            </div>
          </div>
          <button
            type="button"
            className="prev"
            onClick={() => scrollCarousel("previous")}
            aria-label="Previous slide"
          >
            <i className="bi bi-chevron-left" aria-hidden="true"></i>
          </button>
          <button
            type="button"
            className="next"
            onClick={() => scrollCarousel("next")}
            aria-label="Next slide"
          >
            <i className="bi bi-chevron-right" aria-hidden="true"></i>
          </button>
        </div>
      )}
    </>
  );
};

export default Nav;
