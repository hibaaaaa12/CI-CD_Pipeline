import { useNavigate, useLocation } from "react-router-dom";

function ErrorPage({ errorCode = "404", errorMessage = "Page Not Found" }) {
  const navigate = useNavigate();
  const location = useLocation();

  const error = location.state?.error;
  const code = error?.code || errorCode;
  const message = error?.message || errorMessage;

  const getErrorDetails = () => {
    switch (code) {
      case "404":
        return {
          title: "404",
          message: "Oops! Page Not Found",
          description:
            "The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.",
          emoji: "🔍",
        };
      case "403":
        return {
          title: "403",
          message: "Access Denied",
          description: "You do not have permission to access this page.",
          emoji: "🔒",
        };
      case "500":
        return {
          title: "500",
          message: "Server Error",
          description:
            "Something went wrong on our end. Please try again later.",
          emoji: "⚠️",
        };
      case "network":
        return {
          title: "Network Error",
          message: "Connection Failed",
          description:
            "Unable to connect to the server. Please check your internet connection.",
          emoji: "📡",
        };
      case "locked":
        return {
          title: "Locked",
          message: "Time Capsule Still Locked",
          description:
            "Your letters are not ready to be opened yet. Please wait until the unlock date!",
          emoji: "🔒",
        };
      default:
        return {
          title: "Error",
          message: message,
          description: "Something unexpected happened.",
          emoji: "😔",
        };
    }
  };

  const errorDetails = getErrorDetails();

  return (
    <div className="error-page">
      {/* Background shapes 
      <div className="background-shapes">
        <div className="shape circle1"></div>
        <div className="shape triangle"></div>
        <div className="shape circle2"></div>
      </div>*/}

      {/* Stickers */}
      <img src="/images/sticker1.png" alt="sticker" className="sticker1" />
      <img src="/images/sticker2.png" alt="sticker" className="sticker2" />
      <img src="/images/sticker1.png" alt="sticker" className="sticker3" />

      {/* Error Content */}
      <div className="error-content">
        <div className="error-emoji">{errorDetails.emoji}</div>
        <h1 className="error-title">{errorDetails.title}</h1>
        <h2 className="error-message">{errorDetails.message}</h2>
        <p className="error-description">{errorDetails.description}</p>

        {/* Show current path for 404 */}
        {code === "404" && (
          <p className="error-path">
            Requested path: <code>{location.pathname}</code>
          </p>
        )}

        {/* Buttons */}
        <div className="button-container" style={{ marginTop: "40px" }}>
          <button className="back-button" onClick={() => navigate(-1)}>
            ← Go Back
          </button>

          <button className="submit-button" onClick={() => navigate("/")}>
            Home 🏠
          </button>
        </div>
      </div>
    </div>
  );
}

export default ErrorPage;
