import { Link } from "react-router-dom";
import Shoe from "../assets/Grab-gon/shouse.webp";
import phone from "../assets/Grab-gon/phone-case.webp";
import blanket from "../assets/Grab-gon/blankit.webp";
import chapal from "../assets/Grab-gon/chapal.webp";
import chair from "../assets/Grab-gon/chair.webp";
import Card from "../components/Card";
import Footer from "../components/Footer.jsx";
import Nav from "../components/Nav.jsx";
import banner from "../assets/banner/banneer.webp";
import watch from "../assets/shopinCrd Photos/watch.webp";
import worldWatch from "../assets/shopinCrd Photos/world watch.webp";
import brownShirt from "../assets/shopinCrd Photos/brown-shairt.webp";
import blackKurta from "../assets/shopinCrd Photos/black-kurta.webp";
import Nav2 from "../components/Nav2.jsx";
import ShopingCard from "../components/ShopingCard.jsx";
import "./Home.css";

const Home = () => {
  const shopingCardData = [
    {
      images: watch,
      deleteNum: "₹ 1,999",
      currentPrice: "₹ 1,499",
      discount: "25% off",
      name: "Fastrack Analog Black Dial Men's Watch",
    },
    {
      images: worldWatch,
      deleteNum: "₹ 1,22,000",
      currentPrice: "₹ 1,09,800",
      discount: "10% off",
      name: "CIGA DESIGN Blue Planet Analog Watch  - For Men U031-TU04-W6U",
    },
    {
      images: blackKurta,
      deleteNum: "₹ 1,999",
      currentPrice: "₹ 1,499",
      discount: "25% off",
      name: "Fastrack Analog Black Dial Men's Watch",
    },
    {
      images: brownShirt,
      deleteNum: "₹ 2359",
      currentPrice: "₹ 1050",
      discount: "65% off",
      name: "Leather Brown Jaket",
    },
  ];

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
          <Link to="/">
            <img src={banner} alt="" />
          </Link>
        </div>
      </div>
      <Nav2 />
      <div className="shoping-card">
        <p className="headerNote">Exciting Products</p>
        <div className="inner-shoping-card">
          {shopingCardData.map((card, index) => (
            <ShopingCard
              key={index}
              images={card.images}
              deleteNum={card.deleteNum}
              currentPrice={card.currentPrice}
              discount={card.discount}
              name={card.name}
            />
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Home;
