import { Link } from "react-router-dom";
import { useRef, useState } from "react";
import Shoe from "../assets/Grab-gon/shouse.webp";
import phone from "../assets/Grab-gon/phone-case.webp";
import blanket from "../assets/Grab-gon/blankit.webp";
import chapal from "../assets/Grab-gon/chapal.webp";
import chair from "../assets/Grab-gon/chair.webp";
import Card from "../components/Card";
import Footer from "./Footer.jsx";
import Nav from "./Nav.jsx";
import banner from "../assets/banner/banneer.webp";
import Nav2 from "./Nav2.jsx";
import ShopingCard from "../components/ShopingCard.jsx";
import "./Home.css";

const Home = () => {
  return (
    <>
      <Nav />

      <div className="grab-or-gone">
        <div className="inner-green">
          <p>Grab or Gone</p>
          <div className="inner-white">
            <div className="inner-white-item">
              <Card
                className="inner-card"
                imgUrl={Shoe}
                altText="Product 1"
                title="Sale"
                description="upto 70% off"
              />
              <Card
                className="inner-card"
                imgUrl={phone}
                altText="Product 1"
                title="Sale"
                description="upto 90% off"
              />
              <Card
                className="inner-card"
                imgUrl={blanket}
                altText="Product 1"
                title="Sale"
                description="upto 60% off"
              />
              <Card
                className="inner-card"
                imgUrl={chapal}
                altText="Product 1"
                title="Sale"
                description="upto 20% off"
              />
              <Card
                className="inner-card"
                imgUrl={chair}
                altText="Product 1"
                title="Sale"
                description="upto 40% off"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="outer-banner">
        <div className="inner-banner">
          <Link>
            <img src={banner} alt="" />
          </Link>
        </div>
      </div>
      <Nav2 />
      <div className="shoping-card">
        <ShopingCard />
      </div>

      <Footer />
    </>
  );
};

export default Home;
