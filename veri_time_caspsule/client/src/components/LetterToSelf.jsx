import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

function LetterToSelf() {
  const navigate = useNavigate();
  const location = useLocation();
  const maxLength = 2000;

  const { userId, username } = location.state || {};


  const [message, setMessage] = useState("");
  const [charCount, setCharCount] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!userId) {
    return <Navigate to="/start" replace />;
  }


  const handleTextareaChange = (e) => {
    const value = e.target.value;
    setMessage(value);
    setCharCount(value.length);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Submit the letter
      await axios.post("/api/letters", {
        userId: userId,
        type: "self",
        content: message,
      });

      // Navigate to next page
      navigate("/letter-to-verivery", {
        state: { userId, username },
      });
    } catch (error) {
      console.error("Error submitting letter:", error);

      if (
        error.response?.status === 400 &&
        error.response?.data?.message?.includes("already submitted")
      ) {
        alert("You have already submitted a letter to yourself!");
      } else {
        alert("Failed to submit letter. Please try again.");
      }

      setIsSubmitting(false);
    }
  };

  // Get character count color
  const getCharCountColor = () => {
    return charCount > maxLength * 0.9 ? "#e57373" : "#aaa";
  };

  return (
    <div className="letter-page">
      {/* Stickers */}
      <img src="/images/sticker1.png" alt="sticker" className="sticker1" />
      <img src="/images/sticker2.png" alt="sticker" className="sticker2" />
      <img src="/images/sticker1.png" alt="sticker" className="sticker3" />

      <h1>Write to Your Future Self !!</h1>
      <p className="username-display">Welcome, {username}! ✨</p>
      <br />

      {/* Form */}
      <form onSubmit={handleSubmit}>
        <div className="textarea-wrapper">
          <textarea
            id="message1"
            name="message"
            placeholder="Write to your future self..."
            maxLength={maxLength}
            value={message}
            onChange={handleTextareaChange}
            required
          />
          <p id="charCount" style={{ color: getCharCountColor() }}>
            {charCount} / {maxLength}
          </p>
        </div>

        <br />

        {/* Buttons */}
        <div className="button-container">
          <button
            className="back-button"
            type="button"
            onClick={() => navigate("/start")}
            disabled={isSubmitting}
          >
            ← Back
          </button>

          <button
            className="submit-button"
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Submitting..." : "Continue →"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default LetterToSelf;
