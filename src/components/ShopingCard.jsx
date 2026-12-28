import BuyNowButton from "./BuyNowButton";
import "./ShopingCard.css";

const ShopingCard = ({ images, deleteNum, currentPrice, discount, name }) => {
  return (
    <>
      <div className="outer-card">
        <div className="shopingCard">
          <img src={images} alt="" />
          <p className="delete-num">
            <del>{deleteNum}</del>
          </p>
          <span className="current-price">{currentPrice}</span>
          <span className="discount">{discount}</span>
          <span className="name">{name}</span>
          <div className="btn"></div>
          <BuyNowButton />
        </div>
      </div>
    </>
  );
};

export default ShopingCard;
