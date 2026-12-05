
import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import {
  Sprout,
  Leaf,
  CloudSun,
  TrendingUp,
  Mail
} from "lucide-react";

// RENDER BACKEND API
const API = "https://fullstack-ai-crop-recommendation-1.onrender.com/api";

function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const response = await axios.post(`${API}/auth/register`, {
        name: name.trim(),
        email: email.trim().toLowerCase()
      });

      if (response.data.success) {
        navigate("/verify-otp", {
          state: {
            email: email.trim().toLowerCase()
          }
        });
      }

    } catch (err) {
      console.error("Registration error:", err);

      setMessage(
        err.response?.data?.message ||
        "Registration failed. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <section className="auth-visual">

        <div className="brand">
          <Sprout size={32} />
          <span>AgroSmart</span>
        </div>

        <div className="visual-content">

          <span className="welcome-tag">
            JOIN THE SMART FARMING REVOLUTION
          </span>

          <h1>
            Start Growing
            <br />
            Smarter Today.
          </h1>

          <p>
            Create your account and explore intelligent crop
            recommendations, weather insights and AI-powered
            agriculture assistance.
          </p>

          <div className="feature-list">
            <div><Leaf /> Smart Crop Recommendations</div>
            <div><CloudSun /> Real-Time Weather Insights</div>
            <div><TrendingUp /> Data-Driven Farming</div>
          </div>

        </div>

        <div className="visual-footer">
          Growing a smarter agricultural future 🌱
        </div>

      </section>

      <section className="auth-form-section">

        <div className="auth-form-card">

          <div className="mobile-brand">
            <Sprout size={28} /> AgroSmart
          </div>

          <span className="form-tag">GET STARTED</span>

          <h2>Create your account</h2>

          <p className="form-description">
            Enter your details. We'll send a verification code to your Gmail.
          </p>

          {message && (
            <div className="error-message" role="alert">
              <Mail size={19} />
              <span>{message}</span>
            </div>
          )}

          <form onSubmit={handleRegister}>

            <label>Full Name</label>

            <input
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <label>Email Address</label>

            <input
              type="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <button type="submit" disabled={loading}>
              {loading ? "Sending OTP..." : "Send OTP →"}
            </button>

          </form>

          <div className="form-bottom">
            Already have an account?
            <Link to="/"> Login</Link>
          </div>

        </div>

      </section>

    </div>
  );
}

export default Register;
