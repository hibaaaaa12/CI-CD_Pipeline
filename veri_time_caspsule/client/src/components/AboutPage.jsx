import { useNavigate } from "react-router-dom";
import "./../../public/styles/about.css";

function AboutPage() {
  const navigate = useNavigate();

  return (
    <div className="about-page">
      {/* Stickers */}
      <img src="/images/sticker1.png" alt="sticker" className="sticker1" />
      <img src="/images/sticker2.png" alt="sticker" className="sticker2" />
      <img src="/images/sticker1.png" alt="sticker" className="sticker3" />
      <img src="/images/sticker4.png" alt="sticker" className="sticker4" />

      {/* About Content */}
      <div className="about-content">
        <h1>About This Time Capsule</h1>

        <div className="about-section">
          <h2>What is this?</h2>
          <p>
            This is a fan-made interactive time capsule project for Verrers!
            Write letters to your future self and to VERIVERY members, then wait
            for them to unlock on a special date.
          </p>
        </div>

        <div className="about-section">
          <h2>How does it work?</h2>
          <p>
            <strong>1. Write Two Letters:</strong> One to your future self and
            one to VERIVERY
            <br />
            <strong>2. Submit & Wait:</strong> Your letters will be locked in a
            digital time capsule
            <br />
            <strong>3. Get Notified:</strong> We'll email you when it's time to
            unlock
            <br />
            <strong>4. Read & Remember:</strong> Revisit your thoughts from the
            past!
          </p>
        </div>

        <div className="about-section">
          <h2>When will letters unlock?</h2>
          <p>
            All letters will unlock on the same date for everyone. You'll see
            the countdown timer after submitting your letters!
          </p>
        </div>

        <div className="about-section">
          <h2>Privacy & Data</h2>
          <p>
            Your letters are private and stored securely. Your email is only
            used to send you a reminder when your letters unlock. We will never
            share your information with anyone.
          </p>
        </div>

        <div className="about-section">
          <h2>Made with 💜 by Verrers</h2>
          <p>
            This is an unofficial fan project created with love for VERIVERY and
            the Verrer community. Let's capture our feelings and memories
            together!
          </p>
        </div>

        {/* Buttons */}
        <div className="button-container" style={{ marginTop: "40px" }}>
          <button className="back-button" onClick={() => navigate("/")}>
            ← Back
          </button>

          <button className="submit-button" onClick={() => navigate("/start")}>
            Start →
          </button>
        </div>
      </div>
    </div>
  );
}

export default AboutPage;
