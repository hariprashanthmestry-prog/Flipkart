import { Link } from "react-router-dom";

const BuyNowButton = () => {
  return (
    <>
      <Link to="/checkout">
        <button className="buy-now-btn">Buy Now</button>
      </Link>
    </>
  );
};

export default BuyNowButton;
