
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { signInWithPopup } from "firebase/auth";
import axios from "axios";
import { auth, googleProvider } from "../firebase";
import { Leaf, Mail, ShieldCheck, ArrowLeft } from "lucide-react";

// RENDER BACKEND API
const API = "https://fullstack-ai-crop-recommendation-1.onrender.com/api";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  // STEP 1: SEND LOGIN OTP
  const handleSendOTP = async (e) => {
    e.preventDefault();

    try {
      setError("");
      setSuccess("");
      setLoading(true);

      const response = await axios.post(`${API}/auth/login-otp`, {
        email: email.trim().toLowerCase()
      });

      if (response.data.success) {
        setOtpSent(true);
        setSuccess("OTP sent successfully! Please check your Gmail.");
      }

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to send OTP. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // STEP 2: VERIFY LOGIN OTP
  const handleVerifyOTP = async (e) => {
    e.preventDefault();

    try {
      setError("");
      setSuccess("");
      setLoading(true);

      const response = await axios.post(`${API}/auth/verify-login-otp`, {
        email: email.trim().toLowerCase(),
        otp
      });

      if (response.data.success) {
        localStorage.setItem("token", response.data.token);

        localStorage.setItem(
          "user",
          JSON.stringify(response.data.user)
        );

        setSuccess("Login successful! Opening dashboard...");

        setTimeout(() => {
          navigate("/dashboard");
        }, 1000);
      }

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "OTP verification failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // GOOGLE LOGIN
  const handleGoogleLogin = async () => {
    try {
      setError("");
      setSuccess("");
      setLoading(true);

      const result = await signInWithPopup(auth, googleProvider);

      const idToken = await result.user.getIdToken();

      const response = await axios.post(`${API}/auth/google`, {
        idToken
      });

      localStorage.setItem("token", response.data.token);

      localStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
      );

      navigate("/dashboard");

    } catch (err) {
      console.error("Google login error:", err);

      setError(
        err.response?.data?.message ||
        err.message ||
        "Google login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // CHANGE EMAIL
  const handleChangeEmail = () => {
    setOtpSent(false);
    setOtp("");
    setError("");
    setSuccess("");
  };

  return (
    <div className="auth-page">

      {/* LEFT SIDE */}
      <div className="auth-visual">

        <div className="brand">
          <Leaf size={28} />
          <span>AgroSmart</span>
        </div>

        <div className="visual-content">

          <span className="welcome-tag">
            SMART FARMING, BETTER FUTURE
          </span>

          <h1>
            Grow Smarter.
            <br />
            Farm Better.
          </h1>

          <p>
            Discover intelligent crop recommendations and
            modern agricultural insights with AgroSmart AI.
          </p>

        </div>

        <div className="visual-footer">
          AI-powered agriculture platform
        </div>

      </div>

      {/* RIGHT SIDE */}
      <div className="auth-form-section">

        <div className="auth-form-card">

          <div className="mobile-brand">
            <Leaf size={25} />
            AgroSmart
          </div>

          <span className="form-tag">
            WELCOME BACK
          </span>

          <h2>
            {otpSent ? "Verify Your Email" : "Sign in to AgroSmart"}
          </h2>

          <p className="form-description">
            {otpSent
              ? "Enter the six-digit verification code sent to your Gmail."
              : "Login securely using a one-time password sent to your Gmail."
            }
          </p>

          {/* ERROR MESSAGE */}
          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          {/* SUCCESS MESSAGE */}
          {success && (
            <div className="success-message">
              {success}
            </div>
          )}

          {!otpSent ? (

            /* EMAIL FORM */
            <form onSubmit={handleSendOTP}>

              <label>Email Address</label>

              <div className="input-icon-wrapper">
                <Mail size={18} />

                <input
                  type="email"
                  placeholder="Enter your Gmail address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="google-login-btn"
              >
                {loading ? "Sending OTP..." : "Send Login OTP"}
              </button>

            </form>

          ) : (

            /* OTP FORM */
            <form onSubmit={handleVerifyOTP}>

              <label>Email Address</label>

              <input
                type="email"
                value={email}
                readOnly
              />

              <label>Six-Digit OTP</label>

              <div className="input-icon-wrapper">
                <ShieldCheck size={18} />

                <input
                  type="text"
                  placeholder="Enter 6-digit OTP"
                  value={otp}
                  onChange={(e) => {
                    const value = e.target.value
                      .replace(/\D/g, "")
                      .slice(0, 6);

                    setOtp(value);
                  }}
                  maxLength={6}
                  inputMode="numeric"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading || otp.length !== 6}
                className="google-login-btn"
              >
                {loading ? "Verifying..." : "Verify & Login"}
              </button>

              <button
                type="button"
                className="change-email-btn"
                onClick={handleChangeEmail}
                disabled={loading}
              >
                <ArrowLeft size={16} />
                Change Email
              </button>

            </form>

          )}

          <div style={{
            textAlign: "center",
            margin: "22px 0",
            color: "#777"
          }}>
            OR
          </div>

          {/* GOOGLE LOGIN */}
          <button
            type="button"
            className="google-login-btn"
            onClick={handleGoogleLogin}
            disabled={loading}
          >

            <img
              src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
              alt="Google"
              width="20"
            />

            Continue with Google

          </button>

          <p className="form-bottom">
            New to AgroSmart?{" "}
            <Link to="/register">
              Create an account
            </Link>
          </p>

        </div>

      </div>

    </div>
  );
}

export default Login;
