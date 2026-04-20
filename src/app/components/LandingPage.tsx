import DividerComponent from "../utility/DividerComponent";
import CommonLayout from "./CommonLayout";
import FavPlaces from "./FavPlaces";
import Introduction from "./Introduction";

const LandingPage = () => {
  return (
    <CommonLayout>
      <header className="hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h2>Welcome to Shubhaa Tales</h2>
          <p>
            We're here to share our experience of all the trips we did in last
            few years.
          </p>
          <a
            href="https://www.youtube.com/channel/UCIFfCpTTkf8BLiOQVczwxiw"
            className="button"
            target="_blank"
          >
            Follow us on Youtube
          </a>
        </div>
      </header>
      <DividerComponent text="About us" />
      <Introduction />
      <DividerComponent text="Our Favorite Places" />
      <FavPlaces />
    </CommonLayout>
  );
};
export default LandingPage;
