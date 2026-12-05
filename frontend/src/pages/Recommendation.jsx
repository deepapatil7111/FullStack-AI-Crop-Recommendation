
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Leaf,
  ArrowLeft,
  Sprout,
  Trophy,
  Sparkles,
  CloudSun,
  FlaskConical,
  BrainCircuit
} from "lucide-react";
import axios from "axios";
import "./Recommendation.css";

function Recommendation() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    nitrogen: "",
    phosphorus: "",
    potassium: "",
    temperature: "",
    humidity: "",
    ph: "",
    rainfall: ""
  });

  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setRecommendations([]);

    try {
      const response = await axios.post(
        "/api/recommendations/predict",
        formData
      );

      if (response.data.success) {
        setRecommendations(response.data.recommendations);
      } else {
        setError(response.data.message || "Prediction failed.");
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to connect to the AI prediction service."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="recommendation-page">

      {/* PREMIUM HEADER */}
      <header className="recommendation-hero">

        <div className="recommendation-topbar">
          <div className="recommendation-brand">
            <div className="recommendation-logo">
              <Leaf size={25} />
            </div>

            <div className="recommendation-brand-name">
              <strong>AgroSmart</strong>
              <span>SMART AGRICULTURE PLATFORM</span>
            </div>
          </div>

          <button
            className="recommendation-dashboard-btn"
            onClick={() => navigate("/dashboard")}
          >
            <ArrowLeft size={17} />
            Dashboard
          </button>
        </div>

        <div className="recommendation-hero-content">

          <div className="recommendation-hero-text">

            <div className="recommendation-ai-badge">
              <Sparkles size={15} />
              AI-POWERED CROP INTELLIGENCE
            </div>

            <h1>
              Grow Smarter.
              <br />
              <span>Harvest Better.</span>
            </h1>

            <p>
              Let artificial intelligence understand your soil
              and climate conditions to discover the most suitable
              crops for your farmland.
            </p>

            <div className="recommendation-hero-features">
              <span>
                <Sprout size={17} />
                Smart Crop Selection
              </span>

              <span>
                <CloudSun size={17} />
                Climate Analysis
              </span>

              <span>
                <BrainCircuit size={17} />
                AI Predictions
              </span>
            </div>

          </div>

          <div className="recommendation-hero-visual">
            <div className="recommendation-visual-circle">
              <div className="recommendation-visual-inner">
                <Sprout size={105} strokeWidth={1.2} />
              </div>
            </div>

            <div className="recommendation-floating-card">
              <div className="recommendation-floating-icon">
                <FlaskConical size={19} />
              </div>
              <div>
                <strong>Smart Soil Analysis</strong>
                <span>Better farming decisions</span>
              </div>
            </div>
          </div>

        </div>

        <div className="recommendation-hero-glow"></div>

      </header>

      <main className="recommendation-container">

        {/* PAGE INTRO */}
        <div className="recommendation-heading">
          <div className="recommendation-heading-label">
            <Sparkles size={15} />
            PERSONALIZED FARMING INSIGHTS
          </div>

          <h2>Find the Right Crop for Your Land</h2>

          <p>
            Enter your soil nutrients and weather details.
            Our Random Forest model will identify the three
            most suitable crops for your farmland.
          </p>
        </div>

        {/* INPUT FORM */}
        <form
          className="recommendation-form"
          onSubmit={handleSubmit}
        >

          <div className="form-section-title">
            <div className="recommendation-section-icon soil-icon">
              <Sprout size={22} />
            </div>

            <div>
              <h2>Soil Information</h2>
              <p>Provide the nutrient values of your soil.</p>
            </div>
          </div>

          <div className="recommendation-grid">

            <label>
              Nitrogen (N)
              <input
                type="number"
                name="nitrogen"
                value={formData.nitrogen}
                onChange={handleChange}
                placeholder="Example: 90"
                min="0"
                required
              />
            </label>

            <label>
              Phosphorus (P)
              <input
                type="number"
                name="phosphorus"
                value={formData.phosphorus}
                onChange={handleChange}
                placeholder="Example: 42"
                min="0"
                required
              />
            </label>

            <label>
              Potassium (K)
              <input
                type="number"
                name="potassium"
                value={formData.potassium}
                onChange={handleChange}
                placeholder="Example: 43"
                min="0"
                required
              />
            </label>

            <label>
              Soil pH
              <input
                type="number"
                name="ph"
                value={formData.ph}
                onChange={handleChange}
                placeholder="Example: 6.5"
                min="0"
                max="14"
                step="0.1"
                required
              />
            </label>

          </div>

          <div className="recommendation-form-divider"></div>

          <div className="form-section-title">
            <div className="recommendation-section-icon weather-icon">
              <CloudSun size={22} />
            </div>

            <div>
              <h2>Weather Information</h2>
              <p>Provide the weather conditions for your farmland.</p>
            </div>
          </div>

          <div className="recommendation-grid">

            <label>
              Temperature (°C)
              <input
                type="number"
                name="temperature"
                value={formData.temperature}
                onChange={handleChange}
                placeholder="Example: 25"
                step="0.1"
                required
              />
            </label>

            <label>
              Humidity (%)
              <input
                type="number"
                name="humidity"
                value={formData.humidity}
                onChange={handleChange}
                placeholder="Example: 80"
                min="0"
                max="100"
                step="0.1"
                required
              />
            </label>

            <label>
              Expected Seasonal Rainfall (mm)
              <input
                type="number"
                name="rainfall"
                value={formData.rainfall}
                onChange={handleChange}
                placeholder="Example: 200"
                min="0"
                step="0.1"
                required
              />
            </label>

          </div>

          <button
            type="submit"
            className="recommendation-submit"
            disabled={loading}
          >
            {loading ? (
              <>
                <Sparkles size={19} />
                Analyzing Your Soil...
              </>
            ) : (
              <>
                <Sparkles size={19} />
                Get Top 3 Crop Recommendations
              </>
            )}
          </button>

          <p className="recommendation-form-note">
            <Leaf size={14} />
            AI-powered insights to support smarter farming decisions.
          </p>

        </form>

        {/* ERROR */}
        {error && (
          <div className="recommendation-error">
            {error}
          </div>
        )}

        {/* RESULTS */}
        {recommendations.length > 0 && (
          <section className="recommendation-results">

            <div className="form-section-title">
              <div className="recommendation-section-icon result-icon">
                <Trophy size={23} />
              </div>

              <div>
                <h2>Your AI Crop Recommendations</h2>
                <p>
                  Top 3 predictions from the Random Forest model.
                </p>
              </div>
            </div>

            <div className="recommendation-grid">

              {recommendations.map((item, index) => (
                <div
                  className="recommendation-result-card"
                  key={item.crop}
                >
                  <div className="recommendation-result-rank">
                    <Trophy size={16} />
                    Rank #{index + 1}
                  </div>

                  <div className="recommendation-result-plant">
                    <Sprout size={35} />
                  </div>

                  <h2>{item.crop}</h2>

                  <p>
                    Model confidence:
                    <strong> {item.confidence}%</strong>
                  </p>
                </div>
              ))}

            </div>
          </section>
        )}

      </main>
    </div>
  );
}

export default Recommendation;
