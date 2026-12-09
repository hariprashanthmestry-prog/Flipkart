import React from "react";
import { Link } from "react-router-dom";
import creditCard from "../assets/Nav2/CreaditCard.webp";
import flipCardLogin from "../assets/Nav2/flipCardLogin.webp";
import payLater from "../assets/Nav2/paylater.webp";
import loan from "../assets/Nav2/loans.webp";
import travles from "../assets/Nav2/travls.webp";
import giftCard from "../assets/Nav2/giftCard.webp";
import bike from "../assets/Nav2/bike.webp";
import sellPhone from "../assets/Nav2/sell-phone.webp";
import softwere from "../assets/Nav2/software.webp";
import superCharger from "../assets/Nav2/supercharger.webp";
import forGenz from "../assets/Nav2/forGenz.webp";
import orignals from "../assets/Nav2/orignals.webp";
import pay from "../assets/Nav2/pay.webp";
import vouchers from "../assets/Nav2/vouchers.webp";
import nextgen from "../assets/Nav2/nextGen.webp";
import "./Nav2.css";

const Nav2 = () => {
  return (
    <>
      <nav id="nav">
        <ul id="ul">
          <li id="li">
            <Link>
              <img src={creditCard} alt="" />
            </Link>
            <p>Credit C...</p>
          </li>
          <li id="li">
            <Link>
              <img src={flipCardLogin} alt="" />
            </Link>
            <p>Login</p>
          </li>
          <li id="li">
            <Link>
              <img src={payLater} alt="" />
            </Link>
            <p>Pay Later</p>
          </li>
          <li id="li">
            <Link>
              <img src={loan} alt="" />
            </Link>
            <p>Loans</p>
          </li>
          <li id="li">
            <Link>
              <img src={travles} alt="" />
            </Link>
            <p>Travles</p>
          </li>
          <li id="li">
            <Link>
              <img src={giftCard} alt="" />
            </Link>
            <p>Gift Card</p>
          </li>
          <li id="li">
            <Link>
              <img src={bike} alt="" />
            </Link>
            <p>2 Wheeler</p>
          </li>
          <li id="li">
            <Link>
              <img src={sellPhone} alt="" />
            </Link>
            <p>Sell Phone</p>
          </li>
          <li id="li">
            <Link>
              <img src={softwere} alt="" />
            </Link>
            <p>Software</p>
          </li>
          <li id="li">
            <Link>
              <img src={superCharger} alt="" />
            </Link>
            <p>SuperC..</p>
          </li>
          <li id="li">
            <Link>
              <img src={orignals} alt="" />
            </Link>
            <p>Orignals</p>
          </li>
          <li id="li">
            <Link>
              <img src={pay} alt="" />
            </Link>
            <p>Pays</p>
          </li>
          <li id="li">
            <Link>
              <img src={vouchers} alt="" />
            </Link>
            <p>Vouchers</p>
          </li>
          <li id="li">
            <Link>
              <img src={nextgen} alt="" />
            </Link>
            <p>Next Gen</p>
          </li>
        </ul>
      </nav>
    </>
  );
};

export default Nav2;
