import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function TimerPage() {
  const { userId } = useParams();
  const navigate = useNavigate();

  const [eventData, setEventData] = useState(null);
  const [timeRemaining, setTimeRemaining] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEventStatus();
  }, []);

  // Update countdown every second
  useEffect(() => {
    if (!eventData) return;

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const unlockTime = new Date(eventData.unlockDate).getTime();
      const difference = unlockTime - now;

      if (difference <= 0) {
        setIsUnlocked(true);
        clearInterval(interval);
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeRemaining({ days, hours, minutes, seconds });
    }, 1000);

    return () => clearInterval(interval);
  }, [eventData]);

  const fetchEventStatus = async () => {
    try {
      const response = await axios.get("/api/letters/event-status");
      setEventData(response.data.data.event);
      setIsUnlocked(response.data.data.event.isUnlocked);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching event status:", error);
      setLoading(false);
    }
  };

  const handleViewLetters = () => {
    navigate(`/view-letters/${userId}`);
  };

  if (loading) {
    return (
      <div className="timer-page">
        <h1>Loading...</h1>
      </div>
    );
  }

  if (isUnlocked) {
    return (
      <div className="timer-page">
        <img src="/images/sticker1.png" alt="sticker" className="sticker1" />
        <img src="/images/sticker2.png" alt="sticker" className="sticker2" />
        <img src="/images/sticker1.png" alt="sticker" className="sticker3" />

        <div className="unlocked-container">
          <h1>Your Time Capsule is Unlocked!</h1>
          <p>Your letters from the past are ready to read!</p>

          <div className="button-container">
            <button
              className="submit-button-letter"
              onClick={handleViewLetters}
            >
              View My Letters
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="timer-page">
      <img src="/images/sticker1.png" alt="sticker" className="sticker1" />
      <img src="/images/sticker2.png" alt="sticker" className="sticker2" />
      <img src="/images/sticker1.png" alt="sticker" className="sticker3" />

      <h1>Time Capsule Locked !!</h1>
      <p className="timer-subtitle">Your letters will unlock on:</p>
      <p className="unlock-date">
        {new Date(eventData?.unlockDate).toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        })}
      </p>

      <div className="countdown-container">
        <div className="countdown-box">
          <div className="countdown-number">{timeRemaining.days}</div>
          <div className="countdown-label">Days</div>
        </div>

        <div className="countdown-divider">:</div>

        <div className="countdown-box">
          <div className="countdown-number">
            {String(timeRemaining.hours).padStart(2, "0")}
          </div>
          <div className="countdown-label">Hours</div>
        </div>

        <div className="countdown-divider">:</div>

        <div className="countdown-box">
          <div className="countdown-number">
            {String(timeRemaining.minutes).padStart(2, "0")}
          </div>
          <div className="countdown-label">Minutes</div>
        </div>

        <div className="countdown-divider">:</div>

        <div className="countdown-box">
          <div className="countdown-number">
            {String(timeRemaining.seconds).padStart(2, "0")}
          </div>
          <div className="countdown-label">Seconds</div>
        </div>
      </div>

      <p className="timer-message">
        We'll send you an email reminder when your letters are ready! 📧
      </p>

      <div className="button-container" style={{ marginTop: "40px" }}>
        <button className="back-button" onClick={() => navigate("/")}>
          ← Home
        </button>
      </div>
    </div>
  );
}

export default TimerPage;
