import "../src/styles/home.css";
import ListenNow from "../src/assets/buttons/Listen_Now.png";
import GetInvolved from "../src/assets/buttons/Get_Involved.png";
import Donate from "../src/assets/buttons/Donate.png";
import Archive from "../src/assets/buttons/Archive.png";
import Schedule from "../src/assets/buttons/Schedule.png";
import About from "../src/assets/buttons/About.png";
import Shop from "../src/assets/buttons/Merch.png";
import News from "../src/assets/buttons/News.png";
import logo from "../src/assets/logo_white_2.png";
import SurveyButton from "../src/assets/Survey_Button.png";
import { useMediaQuery } from "react-responsive";
import { useQuery, gql } from "@apollo/client";
import ErrorState from "./lib/ErrorState";
import { SURVEY_URL } from "./lib/SideButtons";

const GET_INVOVLED_QUERY = gql`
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

function Home() {
  const isMobile = useMediaQuery({ query: "(max-width: 768px)" });
  const { loading, error, data } = useQuery(GET_INVOVLED_QUERY);
  if (loading) return <p>loading...</p>;
  if (error) return <ErrorState error={error} />;

  const logoImage = data?.allHome?.[0].image?.asset?.url ?? logo;
  const listenNowUrl = "http://216.115.15.236:8888/KXCJ";

  const openStream = () => {
    const streamWindow = window.open(
      listenNowUrl,
      "_blank",
      "popup,width=800,height=600"
    );
    if (streamWindow) streamWindow.opener = null;
  };

  const logoAndSurvey = (
    <>
      <div className="logo">
        <img src={logoImage} alt="logo" />
      </div>
      <a
        href={SURVEY_URL}
        className="survey-button"
        target="_blank"
        rel="noreferrer"
      >
        <img src={SurveyButton} alt="Take the KXCJ 2026 Survey" />
      </a>
    </>
  );

  // Desktop: planks in a ring around the scroll, clockwise from the top
  const ringPlanks = [
    { src: ListenNow, alt: "listen now button", href: "/listenNow", onClick: openStream, wide: true },
    { src: News, alt: "news button", href: "/whatsOn" },
    { src: Schedule, alt: "schedule button", href: "/listenNow" },
    { src: Archive, alt: "archive button", href: "https://archive.org/details/@kxcj-lp", external: true },
    { src: Shop, alt: "merch button", href: "https://kxcj-lp-merch.printify.me", external: true },
    { src: About, alt: "about button", href: "/about" },
    { src: GetInvolved, alt: "get involved button", href: "/getInvolved", wide: true },
    { src: Donate, alt: "donate button", href: "/donate" },
  ];

  return (
    <div className="homepage">
      <div className="landscape-message">
        Please rotate your device to portrait mode.
      </div>
      {isMobile ? (
        <div className="in-cont">
          {logoAndSurvey}
          <div className="buttons-home">
            <a href="/">
              <img
                src={ListenNow}
                id="plank"
                alt="menu button"
                onClick={openStream}
              />
            </a>
            <a href="/donate" className="donatePlank">
              <img src={Donate} id="plank" alt="menu button" />
            </a>
            <a href="/listenNowMobile" className="donatePlank">
              <img src={Schedule} id="plank" alt="menu button" />
            </a>
            <a
              href="https://archive.org/details/@kxcj-lp"
              className="donatePlank"
              target="_blank"
              rel="noreferrer"
            >
              <img src={Archive} id="plank" alt="menu button" />
            </a>
            <a
              href="https://kxcj-lp-merch.printify.me"
              className="donatePlank shopPlank"
              target="_blank"
              rel="noreferrer"
            >
              <img src={Shop} id="plank" alt="merch button" />
            </a>
          </div>
        </div>
      ) : (
        <div className="plank-ring">
          <div className="ring-center">{logoAndSurvey}</div>
          {ringPlanks.map((plank, i) => {
            const angle = -Math.PI / 2 + (i * 2 * Math.PI) / ringPlanks.length;
            return (
              <a
                key={plank.alt}
                href={plank.href}
                className={plank.wide ? "ring-plank wide" : "ring-plank"}
                style={{
                  // wide planks sit a little closer in so they don't touch the screen edge
                  left: `${50 + (plank.wide ? 36 : 40) * Math.cos(angle)}%`,
                  top: `${50 + 40 * Math.sin(angle)}%`,
                }}
                target={plank.external ? "_blank" : undefined}
                rel="noreferrer"
                onClick={plank.onClick}
              >
                <img src={plank.src} alt={plank.alt} />
              </a>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default Home;
