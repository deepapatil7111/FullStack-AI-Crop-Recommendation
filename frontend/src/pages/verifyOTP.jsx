
import { useState } from "react";
import axios from "axios";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Sprout,
  Leaf,
  CloudSun,
  TrendingUp,
  Mail,
  ShieldCheck
} from "lucide-react";

// RENDER BACKEND API
const API = "https://fullstack-ai-crop-recommendation-1.onrender.com/api";

function VerifyOTP() {
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState(
    location.state?.email || ""
  );
  const [otp, setOtp] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleVerify = async (e) => {
    e.preventDefault();

    setMessage("");
    setSuccess(false);

    if (!email.trim()) {
      setMessage("Email address is missing. Please register again.");
      return;
    }

    if (!/^\d{6}$/.test(otp)) {
      setMessage("Please enter a valid six-digit OTP.");
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(`${API}/auth/verify-otp`, {
        email: email.trim().toLowerCase(),
        otp: otp.trim()
      });

      if (response.data.success) {
        setSuccess(true);
        setMessage(
          response.data.message ||
          "Email verified successfully! You can now log in."
        );

        setTimeout(() => {
          navigate("/");
        }, 2000);
      }
    } catch (err) {
      console.error("OTP verification error:", err);

      setMessage(
        err.response?.data?.message ||
        "OTP verification failed. Please try again."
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
            SECURE ACCOUNT VERIFICATION
          </span>

          <h1>
            One Step
            <br />
            Away From Growing.
          </h1>

          <p>
            Verify your email address to access intelligent
            crop recommendations, weather insights and
            AI-powered agriculture assistance.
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

          <span className="form-tag">
            EMAIL VERIFICATION
          </span>

          <h2>Verify your email</h2>

          <p className="form-description">
            Enter the six-digit verification code sent to your Gmail.
          </p>

          {message && (
            <div
              className={success ? "success-message" : "error-message"}
              role="alert"
            >
              <Mail size={19} />
              <span>{message}</span>
            </div>
          )}

          <form onSubmit={handleVerify}>

            <label>Email Address</label>

            <input
              type="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label>Verification Code</label>

            <input
              type="text"
              placeholder="Enter 6-digit OTP"
              value={otp}
              onChange={(e) =>
                setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
              }
              maxLength={6}
              inputMode="numeric"
              autoComplete="one-time-code"
              required
            />

            <button type="submit" disabled={loading || success}>
              {loading ? "Verifying..." : success ? "Verified ✓" : "Verify OTP →"}
            </button>

          </form>

          <div className="form-bottom">
            <ShieldCheck size={17} />
            {" "}Your account is protected.
          </div>

          <div className="form-bottom">
            Already verified?
            <Link to="/"> Login</Link>
          </div>

        </div>

      </section>

    </div>
  );
}

export default VerifyOTP;
