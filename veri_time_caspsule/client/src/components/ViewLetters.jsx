import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function ViewLetters() {
  const { userId } = useParams();
  const navigate = useNavigate();

  const [letters, setLetters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentLetter, setCurrentLetter] = useState(0);

  useEffect(() => {
    fetchLetters();
  }, [userId]);

  const fetchLetters = async () => {
    try {
      const response = await axios.get(`/api/letters/user/${userId}`);
      setLetters(response.data.data.letters);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching letters:", error);
      setError(error.response?.data?.message || "Failed to load letters");
      setLoading(false);
    }
  };

  const handleNextLetter = () => {
    if (currentLetter < letters.length - 1) {
      setCurrentLetter(currentLetter + 1);
    }
  };

  const handlePrevLetter = () => {
    if (currentLetter > 0) {
      setCurrentLetter(currentLetter - 1);
    }
  };

  if (loading) {
    return (
      <div className="view-letters-page">
        <h1>Loading your letters...</h1>
      </div>
    );
  }

  if (error) {
    return (
      <div className="view-letters-page">
        <h1>Oops! 😔</h1>
        <p className="error-message">{error}</p>
        <div className="button-container" style={{ marginTop: "40px" }}>
          <button className="back-button" onClick={() => navigate("/")}>
            ← Home
          </button>
        </div>
      </div>
    );
  }

  if (letters.length === 0) {
    return (
      <div className="view-letters-page">
        <h1>No Letters Found 📭</h1>
        <p>You haven't written any letters yet!</p>
        <div className="button-container" style={{ marginTop: "40px" }}>
          <button className="submit-button" onClick={() => navigate("/start")}>
            Write Letters
          </button>
        </div>
      </div>
    );
  }

  const letter = letters[currentLetter];

  return (
    <div className="view-letters-page">
      <img src="/images/sticker1.png" alt="sticker" className="sticker1" />
      <img src="/images/sticker2.png" alt="sticker" className="sticker2" />
      <img src="/images/sticker1.png" alt="sticker" className="sticker3" />

      <h1>Your Time Capsule Letters 💌</h1>

      {/* Letter Navigation */}
      <div className="letter-tabs">
        <button
          className={`letter-tab ${currentLetter === 0 ? "active" : ""}`}
          onClick={() => setCurrentLetter(0)}
        >
          Letter to Self
        </button>
        {letters.length > 1 && (
          <button
            className={`letter-tab ${currentLetter === 1 ? "active" : ""}`}
            onClick={() => setCurrentLetter(1)}
          >
            Letter to Verivery
          </button>
        )}
      </div>

      <div className="letter-display">
        <div className="letter-header">
          <div className="letter-meta">
            <p>
              <strong>From:</strong> {letter.sender}
            </p>
            <p>
              <strong>To:</strong> {letter.receiver}
            </p>
            <p>
              <strong>Date:</strong>{" "}
              {new Date(letter.writtenDate).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          </div>
        </div>

        <div className="letter-content">
          <p>{letter.content}</p>
        </div>
      </div>

      <div className="letter-navigation">
        <button
          className="back-button"
          onClick={handlePrevLetter}
          disabled={currentLetter === 0}
          style={{ opacity: currentLetter === 0 ? 0.5 : 1 }}
        >
          ← Previous
        </button>

        <span className="letter-counter">
          {currentLetter + 1} / {letters.length}
        </span>

        <button
          className="submit-button"
          onClick={handleNextLetter}
          disabled={currentLetter === letters.length - 1}
          style={{ opacity: currentLetter === letters.length - 1 ? 0.5 : 1 }}
        >
          Next →
        </button>
      </div>
    </div>
  );
}

export default ViewLetters;
