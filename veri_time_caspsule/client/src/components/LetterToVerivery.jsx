import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

function LetterToVerivery() {
  const navigate = useNavigate();
  const location = useLocation();
  const maxLength = 2000;

  // Get user data from previous page
  const { userId, username } = location.state || {};

  // Redirect if no user data
  useEffect(() => {
    if (!userId) {
      console.log("❌ No userId found, redirecting to start");
      navigate("/start");
    }
  }, [userId, navigate]);

  // State for form fields
  const [message, setMessage] = useState("");
  const [charCount, setCharCount] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Handle textarea change
  const handleTextareaChange = (e) => {
    const value = e.target.value;
    setMessage(value);
    setCharCount(value.length);
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    console.log("📤 Submitting letter to Verivery:", {
      userId,
      messageLength: message.length,
    });

    try {
      // Submit letter to Verivery
      const response = await axios.post("/api/letters", {
        userId: userId,
        type: "verivery",
        content: message,
      });

      console.log("✅ Letter submitted successfully:", response.data);

      // Navigate to timer page
      navigate(`/timer/${userId}`);
    } catch (error) {
      console.error("❌ Error submitting letter:", error);
      console.error("Error response:", error.response?.data);

      // Show specific error message
      if (
        error.response?.status === 400 &&
        error.response?.data?.message?.includes("already submitted")
      ) {
        alert("You have already submitted a letter to Verivery!");
      } else if (error.response?.status === 403) {
        alert(
          "The writing period has ended. Letters can no longer be submitted."
        );
      } else if (error.response?.data?.message) {
        alert(`Error: ${error.response.data.message}`);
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

  // Don't render if no userId
  if (!userId) {
    return null;
  }

  return (
    <div className="letter-page">
      {/* Stickers */}
      <img src="/images/sticker1.png" alt="sticker" className="sticker1" />
      <img src="/images/sticker2.png" alt="sticker" className="sticker2" />
      <img src="/images/sticker1.png" alt="sticker" className="sticker3" />

      <h1>Write to Verivery Members !!</h1>
      <p className="username-display">
        Hi {username}! Send your message to Verivery ✨
      </p>

      {/* Form */}
      <form onSubmit={handleSubmit}>
        {/* Textarea with character count */}
        <div className="textarea-wrapper">
          <textarea
            id="message2"
            name="message2"
            placeholder="Write to Verivery..."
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
            onClick={() =>
              navigate("/letter-to-self", { state: { userId, username } })
            }
            disabled={isSubmitting}
          >
            ← Back
          </button>

          <button
            className="submit-button"
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Submitting..." : "Submit"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default LetterToVerivery;
