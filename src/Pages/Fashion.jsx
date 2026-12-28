import Nav from "../components/Nav";
import { Link } from "react-router-dom";
import { Outlet } from "react-router-dom";
import newYearStor from "../assets/Fashon/fashion_nav1_container_data/newYearStore.webp";
import shirt from "../assets/Fashon/fashion_nav1_container_data/shirt.webp";
import jacket from "../assets/Fashon/fashion_nav1_container_data/jacket_sweet.webp";
import sport_shoes from "../assets/Fashon/fashion_nav1_container_data/sports_shoes.webp";
import watches from "../assets/Fashon/fashion_nav1_container_data/watches.webp";
import kid_clothing from "../assets/Fashon/fashion_nav1_container_data/kid_clothing.webp";
import lauggage from "../assets/Fashon/fashion_nav1_container_data/laugges.webp";
import trackSuite from "../assets/Fashon/fashion_nav1_container_data/trackSuite.webp";
import athleissure from "../assets/Fashon/fashion_nav1_container_data/athleissure.webp";
import formal from "../assets/Fashon/fashion_nav1_container_data/formals.webp";
import trackpants from "../assets/Fashon/fashion_nav1_container_data/trackpants.webp";
import formalShoes from "../assets/Fashon/fashion_nav1_container_data/formalShoes.webp";
import sneakers from "../assets/Fashon/fashion_nav1_container_data/sneakers.webp";
import cargo from "../assets/Fashon/fashion_nav1_container_data/cargo.webp";
import jeans from "../assets/Fashon/fashion_nav1_container_data/jeans.webp";
import Brirf from "../assets/Fashon/fashion_nav1_container_data/Brirf.webp";
import trends from "../assets/Fashon/fashion_nav1_container_data/trends.webp";
import sportsstore from "../assets/Fashon/fashion_nav1_container_data/sportsstore.webp";
import "./fashion.css";

const Fashion = () => {
  const fashion_nav1_container_data = [
    {
      id: 1,
      img: newYearStor,
      title: "New Year Store",
    },
    {
      id: 2,
      img: shirt,
      title: "Shirts",
    },
    {
      id: 3,
      img: jacket,
      title: "Jackets and Coats",
    },
    {
      id: 4,
      img: sport_shoes,
      title: "Sports Shoes",
    },
    {
      id: 5,
      img: watches,
      title: "Watches",
    },
    {
      id: 6,
      img: kid_clothing,
      title: "Kids Clothing",
    },
    {
      id: 7,
      img: lauggage,
      title: "Luggage",
    },
    {
      id: 8,
      img: trackSuite,
      title: "Track Suites",
    },
    {
      id: 9,
      img: athleissure,
      title: "Athleisure",
    },
    {
      id: 10,
      img: formal,
      title: "Formal Wear",
    },
    {
      id: 11,
      img: trackpants,
      title: "Track Pants",
    },
    {
      id: 12,
      img: formalShoes,
      title: "Formal Shoes",
    },
    {
      id: 13,
      img: sneakers,
      title: "Sneakers",
    },
    {
      id: 14,
      img: cargo,
      title: "Cargo Pants",
    },
    {
      id: 15,
      img: jeans,
      title: "Jeans",
    },
    {
      id: 16,
      img: Brirf,
      title: "Briefs, Vest",
    },
    {
      id: 17,
      img: trends,
      title: "Trends",
    },
    {
      id: 18,
      img: sportsstore,
      title: "Sports Store",
    },
  ];

  const fashion_nav2_container_data = [
    {
      id: 1,
      img: newYearStor,
      title: "New Year Store",
    },
    {
      id: 2,
      img: shirt,
      title: "Shirts",
    },
    {
      id: 3,
      img: jacket,
      title: "Jackets and Coats",
    },
    {
      id: 4,
      img: sport_shoes,
      title: "Sports Shoes",
    },
    {
      id: 5,
      img: watches,
      title: "Watches",
    },
    {
      id: 6,
      img: kid_clothing,
      title: "Kids Clothing",
    },
    {
      id: 7,
      img: lauggage,
      title: "Luggage",
    },
    {
      id: 8,
      img: trackSuite,
      title: "Track Suites",
    },
  ];

  return (
    <>
      <Nav />
      <div className="outer-fashion-box">
        <div className="fashion-nav1">
          {fashion_nav1_container_data.map((item) => (
            <div className="fashion-nav1-container" key={item.id}>
              <img src={item.img} alt={item.title} />
              <p className="title">{item.title}</p>
            </div>
          ))}
        </div>
        <div className="fashion-nav2">
          {fashion_nav2_container_data.map((item) => (
            <div className="fashion-nav2-container" key={item.id}>
              <img src={item.img} alt={item.title} />
              <p className="title">{item.title}</p>
            </div>
          ))}
        </div>
      </div>

      <Outlet />
    </>
  );
};

export default Fashion;
