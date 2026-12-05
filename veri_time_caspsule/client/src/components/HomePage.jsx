import { useNavigate } from "react-router-dom";
import "./../../public/styles/style.css";

function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="home-page">
      {/* Logo and stickers */}
      <div className="image-container">
        <img src="/images/VERIVERY.png" alt="logo" className="logo" />
        <img src="/images/sticker1.png" alt="sticker" className="sticker1" />
        <img src="/images/sticker2.png" alt="sticker" className="sticker2" />
        <img src="/images/sticker1.png" alt="sticker" className="sticker3" />
        <img src="/images/sticker4.png" alt="sticker" className="sticker4" />
      </div>
      <br />

      {/* Button container */}
      <div className="button-container" style={{ marginTop: "-80px", marginLeft: "570px" }}>
        <div className="button" style={{ marginTop: "-20px" }}>
          <button onClick={() => navigate("/about")}>About</button>
        </div>

        <div className="button" style={{ marginTop: "-20px" }}>
          <button onClick={() => navigate("/start")}>Start</button>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
