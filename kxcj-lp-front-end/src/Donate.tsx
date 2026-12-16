import React from "react";
import { useLocation } from "react-router-dom";
import "./styles/pages.css";
import Paypal from "./assets/buttons/PayPal.png";
import DonateAVehicle from "./assets/buttons/Donate_A_Vehicle.png";
import Supporters from "./assets/buttons/Supporters.png";
import ListenNow from "./assets/buttons/Listen_Now.png";
import Logo from "./assets/logo_white_2.png";
import SideButtons from "./lib/SideButtons";
import Footer from "./lib/Footer";
import { useMediaQuery } from "react-responsive";
import { useQuery, gql } from "@apollo/client";
import ErrorState from "./lib/ErrorState";

const GET_HOME_QUERY = gql`
  query GetHome {
    allHome {
      image {
        asset {
          url
        }
      }
    }
  }
`;

function Donate() {
  const location = useLocation();
  const isMobile = useMediaQuery({ query: "(max-width: 768px)" });
  const { loading, error, data } = useQuery(GET_HOME_QUERY);

  const listenNowUrl = "http://216.115.15.236:8888/KXCJ";

  if (loading) return <p>loading...</p>;
  if (error) return <ErrorState error={error} />;

  const logoImage = data?.allHome?.[0]?.image?.asset?.url ?? Logo;

  const supportersButton = (
    <a role="button" href="/supporters" className="button-wood-plank">
      <img src={Supporters} alt="supporters" id="supporters" />
    </a>
  );

  const paypalOneTimeButton = (
    <a
      role="button"
      href="https://www.paypal.com/donate?hosted_button_id=D4VVLZXCKBVPS"
      className="button-wood-plank"
    >
      <img src={Paypal} alt="donate with PayPal" id="paypal-onetime" />
    </a>
  );

  const donateVehicleButton = (
    <a
      role="button"
      href="https://careasy.org/KXCJ"
      className="button-wood-plank"
    >
      <img src={DonateAVehicle} alt="donate a vehicle" id="donate" />
    </a>
  );

  return (
    <div className="container-test">
      <div className="background-test-donate" />
      <div className="sidebar-test donate-sidebar">
        <SideButtons back currentPage={location.pathname} />
      </div>
      <div className="landscape-message">
        Please rotate your device to portrait mode.
      </div>
      <div className="custom-donate in-cont">
        <div className="donate-component-test">
          {" "}
          <img src={logoImage} alt="scroll" />
        </div>
        {isMobile ? (
          <>
            <div className="donate-image">
              {donateVehicleButton}
              {paypalOneTimeButton}
              {supportersButton}
            </div>
          </>
        ) : (
          <>
            <div className="donate-image">
              {supportersButton}
              {paypalOneTimeButton}
              {donateVehicleButton}
            </div>
          </>
        )}
        <div className="listenMobileButton">
          <a href={listenNowUrl} target="_blank" rel="noopener noreferrer">
            <img src={ListenNow} alt="archive button" id="listenButton" />
          </a>
        </div>
        {!isMobile && <Footer />}
      </div>
    </div>
  );
}

export default Donate;
