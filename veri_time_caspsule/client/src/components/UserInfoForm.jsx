import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function UserInfoForm() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};

    // Username validation
    if (!formData.username.trim()) {
      newErrors.username = "Username is required";
    } else if (formData.username.trim().length < 2) {
      newErrors.username = "Username must be at least 2 characters";
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Create user
      const response = await axios.post("/api/users", {
        username: formData.username.trim(),
        email: formData.email.trim(),
      });

      const userId = response.data.data.user.id;
      const username = response.data.data.user.username;

      // Navigate to first letter page with user data
      navigate("/letter-to-self", {
        state: {
          userId,
          username,
        },
      });
    } catch (error) {
      console.error("Error creating user:", error);

      // Handle specific error cases
      if (
        error.response?.status === 400 &&
        error.response?.data?.message?.includes("Email already registered")
      ) {
        setErrors({
          email:
            "This email is already registered. Please use a different email.",
        });
      } else if (
        error.response?.status === 400 &&
        error.response?.data?.message?.includes("Email is required")
      ) {
        setErrors({
          email: "Email is required to receive unlock notifications.",
        });
      } else {
        setErrors({ general: "Failed to create account. Please try again." });
      }

      setIsSubmitting(false);
    }
  };

  return (
    <div className="user-info-page">
      {/* Stickers */}
      <img src="/images/sticker1.png" alt="sticker" className="sticker1" />
      <img src="/images/sticker2.png" alt="sticker" className="sticker2" />
      <img src="/images/sticker1.png" alt="sticker" className="sticker3" />

      <h1>Welcome to the Time Capsule!!</h1>
      <p className="subtitle" style={{ marginTop: "0.1px" }}>
        Let's get started with your information
      </p>

      {/* Form */}
      <form onSubmit={handleSubmit} className="user-info-form">
        {errors.general && (
          <div className="error-message-box">{errors.general}</div>
        )}

        {/* Username Field */}
        <div className="form-group">
          <label htmlFor="username">Username / Nickname *</label>
          <input
            type="text"
            id="username"
            name="username"
            placeholder="Enter your name or nickname"
            value={formData.username}
            onChange={handleInputChange}
            className={errors.username ? "error" : ""}
            disabled={isSubmitting}
            required
          />
          {errors.username && (
            <span className="error-text">{errors.username}</span>
          )}
        </div>

        {/* Email Field */}
        <div className="form-group">
          <label htmlFor="email">Email *</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="your@email.com"
            value={formData.email}
            onChange={handleInputChange}
            className={errors.email ? "error" : ""}
            disabled={isSubmitting}
            required
          />
          {errors.email && <span className="error-text">{errors.email}</span>}
          <span className="helper-text">
            We'll send you a reminder when your letters unlock! 📧
          </span>
        </div>

        {/* Buttons */}
        <div className="button-container" style={{ marginTop: "40px" }}>
          <button
            type="button"
            className="back-button"
            onClick={() => navigate("/")}
            disabled={isSubmitting}
          >
            ← Back
          </button>

          <button
            type="submit"
            className="submit-button"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Creating..." : "Next →"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default UserInfoForm;
