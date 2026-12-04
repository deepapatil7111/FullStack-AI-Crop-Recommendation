
import { useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { Sprout, Mail, ShieldCheck } from "lucide-react";

function VerifyOTP() {
  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email || "";

  const [otp, setOtp] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleVerify = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!email) {
      setMessage("Email address missing. Please register again.");
      return;
    }

    if (!/^\d{6}$/.test(otp)) {
      setMessage("Please enter a valid 6-digit OTP.");
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post("/api/auth/verify-otp", {
        email,
        otp
      });

      setMessage(response.data.message);

      setTimeout(() => {
        navigate("/");
      }, 1500);

    } catch (error) {
      setMessage(
        error.response?.data?.message || "OTP verification failed."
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
          <span className="welcome-tag">SECURE YOUR ACCOUNT</span>

          <h1>One Last Step.<br />Grow Smarter.</h1>

          <p>
            Verify your email address to unlock intelligent
            crop recommendations, weather insights and
            AI-powered agricultural assistance.
          </p>

          <div className="feature-list">
            <div><ShieldCheck /> Secure Email Verification</div>
            <div><Mail /> Personalised Farming Insights</div>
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

          <div className="otp-icon">
            <Mail size={30} />
          </div>

          <span className="form-tag">EMAIL VERIFICATION</span>

          <h2>Verify your email</h2>

          <p className="form-description">
            We've sent a 6-digit verification code to:
          </p>

          <p className="otp-email">{email || "Email not available"}</p>

          {message && (
            <div className="error-message">{message}</div>
          )}

          <form onSubmit={handleVerify}>
            <label>Enter 6-digit OTP</label>

            <input
              type="text"
              inputMode="numeric"
              maxLength={6}
              placeholder="Enter your OTP"
              value={otp}
              onChange={(e) =>
                setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
              }
              required
            />

            <button type="submit" disabled={loading || !email}>
              {loading ? "Verifying..." : "Verify Email →"}
            </button>
          </form>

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
