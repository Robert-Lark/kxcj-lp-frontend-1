import "../src/styles/listenNow.css";
import SideButtons from "./lib/SideButtons";
import SteamNow from "./assets/buttons/News.png";
import Archive from "./assets/buttons/Archive.png";
import VisitGrantsPass from "./assets/buttons/Visit_Grants_Pass.png";
import Donate from "./assets/buttons/Donate.png";
import ListenNowPlank from "./assets/buttons/Listen_Now.png";
import { useLocation, useNavigate } from "react-router-dom";
import Footer from "./lib/Footer";
import React from "react";

function ListenNow() {
  const location = useLocation();
  const navigate = useNavigate(); // Initialize the useNavigate hook

  const handleClick = () => {
    navigate("/whatsOn"); // Navigate to the /whatsOn page
  };

  const listenNowUrl = "http://216.115.15.236:8888/KXCJ";

  const openStream = () => {
    const streamWindow = window.open(
      listenNowUrl,
      "_blank",
      "popup,width=800,height=600"
    );
    if (streamWindow) streamWindow.opener = null;
  };


  return (
    <div>
      <div className="listenNowContainer">
        <div className="sidebar listen-sidebar">
          <SideButtons currentPage={location.pathname} listenNow cal about survey />
        </div>
        <div className="content">
          <div className="buttons-listen-now">
            <img
              src={ListenNowPlank}
              alt="listen now button"
              id="listenTop"
              onClick={openStream}
            />
            <img
              src={SteamNow}
              alt="news button"
              id="whatsUp"
              onClick={handleClick}
            />
            <a
              href="https://www.archive.org/details/@kxcj-lp"
              className="archiveLink"
            >
              <img src={Archive} alt="archive button" id="archive" />
            </a>
            <a
              href="https://visitgrantspass.com"
              target="_blank"
              rel="noreferrer"
            >
              <img
                src={VisitGrantsPass}
                alt="photos by Visit Grants Pass"
                id="visitGrantsPass"
              />
            </a>
            <div className="donateMobileButton">
              <a href="/donate">
                <img src={Donate} alt="archive button" id="donateListen" />
              </a>
            </div>
          </div>
<div className="tock-class">
          <div
            className="tock"
            data-tockify-component="calendar"
            data-tockify-calendar="kxcjfm"
            data-tockify-height="800px"
            data-tockify-max-width="1100px"
          ></div>
          </div>
                    <Footer />
        </div>
      

      
      </div>
    </div>
  );
}

export default ListenNow;
